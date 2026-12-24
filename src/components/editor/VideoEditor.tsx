
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import { X } from "lucide-react";

import EditorHeader from "./EditorHeader";
import EditorSidebar from "./EditorSidebar";
import MediaPanel from "./MediaPanel";
import VideoPreview from "./VideoPreview";
import PlaybackControls from "./PlaybackControls";
import TimelineToolbar from "./TimelineToolbar";
import VideoTimeline from "./VideoTimeline";
import AdjustmentsPanel from "./AdjustmentsPanel";
import ExportDialog from "./ExportDialog";
import { DEFAULT_TRANSITION_SECONDS } from "./engine";

import type { TimelineAction } from "./TimelineToolbar";
import type { TimelineSelection } from "./VideoTimeline";
import { importFile, reconnect, reconnectAudio } from "./editor.media";

import {
  mediaClips,
  initialTimelineClips,
  initialTextLayers,
  initialAdjustments,
  EDITOR_STORAGE_KEY,
  PROJECT_DURATION,
} from "./editor.data";

import type {
  EditorTool,
  EditorDraft,
  EditorSource,
  MediaClip,
  AudioClip,
  TextLayer,
  TimelineClip,
  AdjustmentKey,
} from "./editor.types";

const initialDraft: EditorDraft = {
  title: "Midnight Drive (Music Video)",
  clips: initialTimelineClips,
  textLayers: initialTextLayers,
  adjustments: initialAdjustments,
  aspectRatio: "16:9",
  duration: PROJECT_DURATION,
};

/** The timeline clip that holds the opened Rotor video. */
const SOURCE_CLIP_ID = "source-video";

const noAdjustments = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  hue: 0,
  vignette: 0,
  sharpness: 0,
};

function sourceMedia(source: EditorSource): MediaClip {
  return {
    id: SOURCE_CLIP_ID,
    name: "Your video",
    image: source.image,
    duration: source.duration,
    videoUrl: source.videoUrl,
  };
}

function draftFor(source: EditorSource): EditorDraft {
  return {
    title: source.title,
    clips: [
      {
        ...sourceMedia(source),
        timelineId: crypto.randomUUID(),
        start: 0,
        length: source.duration,
        sourceOffset: 0,
        speed: 1,
      },
    ],
    textLayers: [],
    adjustments: noAdjustments,
    aspectRatio: source.aspectRatio,
    duration: source.duration,
    audio: source.music
      ? [
          {
            id: crypto.randomUUID(),
            name: source.music.name,
            url: source.music.url,
            song: true,
            duration: source.music.duration,
            start: 0,
            length: source.music.duration,
            sourceOffset: 0,
            volume: 100,
          },
        ]
      : [],
  };
}

/** Drafts saved before the audio lane held several sounds had one song lane. */
function upgradeDraft(draft: EditorDraft): EditorDraft {
  if (draft.audio || !draft.music) return { ...draft, audio: draft.audio ?? [] };
  const { music, ...rest } = draft;
  const skipped = Math.max(0, -music.start);
  return {
    ...rest,
    audio: [
      {
        id: crypto.randomUUID(),
        name: music.name,
        url: music.url,
        song: true,
        duration: music.duration,
        start: Math.max(0, music.start),
        length: music.duration - skipped,
        sourceOffset: skipped,
        volume: 100,
      },
    ],
  };
}

/** Where playback ends: the last end of any clip, text or sound. */
function withDuration(draft: EditorDraft): EditorDraft {
  const ends = [
    ...draft.clips.map((clip) => clip.start + clip.length),
    ...draft.textLayers.map((layer) => layer.start + layer.duration),
    ...(draft.audio ?? []).map((sound) => sound.start + sound.length),
  ];
  return { ...draft, duration: Math.max(1, ...ends) };
}



/**
 * Without `source`, the editor shows sample content. With it, the editor opens
 * on that video, and its draft is saved separately for that video.
 */
export default function VideoEditor({ source }: { source?: EditorSource }) {
  const storageKey = source
    ? `${EDITOR_STORAGE_KEY}:${source.key}`
    : EDITOR_STORAGE_KEY;

  const [draft, setDraft] = useState<EditorDraft>(() =>
    source ? draftFor(source) : initialDraft
  );

  const [past, setPast] = useState<EditorDraft[]>([]);
  const [future, setFuture] = useState<EditorDraft[]>([]);

  const [activeTool, setActiveTool] =
    useState<EditorTool>("Media");

  const [selectedMedia, setSelectedMedia] =
    useState<MediaClip>(() =>
      source ? sourceMedia(source) : mediaClips[0]
    );

  const [selection, setSelection] =
    useState<TimelineSelection | null>(
      source ? null : { kind: "clip", id: "timeline-1" }
    );

  const selectedId = selection?.kind === "clip" ? selection.id : "";
  const setSelectedId = (id: string) =>
    setSelection(id ? { kind: "clip", id } : null);

  const [currentTime, setCurrentTime] = useState(source ? 0 : 12);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(65);
  const [zoom, setZoom] = useState(1);
  const [saved, setSaved] = useState(false);
  const [showRender, setShowRender] = useState(false);
  const [message, setMessage] = useState("");
  const [uploads, setUploads] = useState<MediaClip[]>([]);
  const [uploading, setUploading] = useState(false);
  // Autosave waits until the saved draft has been read back.
  const [restored, setRestored] = useState(!source);
  const uploadUrls = useRef(new Map<string, string>());
  const uploadsKey = `${storageKey}:uploads`;

  // Restore the saved draft and uploads.

  useEffect(() => {
    let active = true;
    const urls = uploadUrls.current;

    const restore = async () => {
      try {
        const storedUploads = source && localStorage.getItem(uploadsKey);
        if (storedUploads) {
          const list = JSON.parse(storedUploads) as MediaClip[];
          const reconnected = await Promise.all(list.map((clip) => reconnect(clip, urls)));
          if (active) setUploads(reconnected);
        }

        const stored = localStorage.getItem(storageKey);
        if (!stored) return;
        const parsed = JSON.parse(stored) as EditorDraft;
        if (!Array.isArray(parsed.clips) || !(parsed.duration > 0)) return;

        if (source) {
          // Links to Rotor's video and to uploads expire: point clips at current ones.
          parsed.clips = await Promise.all(
            parsed.clips.map((clip) =>
              clip.id === SOURCE_CLIP_ID
                ? { ...clip, videoUrl: source.videoUrl, image: source.image }
                : reconnect(clip, urls)
            )
          );
        }

        const upgraded = upgradeDraft(parsed);
        if (source) {
          // The song's link comes from the server again; uploads from the browser.
          upgraded.audio = await Promise.all(
            (upgraded.audio ?? []).map((sound) =>
              sound.song && source.music
                ? { ...sound, url: source.music.url, duration: source.music.duration }
                : reconnectAudio(sound, urls)
            )
          );
        }
        if (!active) return;

        setDraft(withDuration(upgraded));
        setSelectedId("");
        setSaved(true);
      } catch {
        if (active) setMessage("Unable to restore your editor draft.");
      } finally {
        if (active) setRestored(true);
      }
    };

    void restore();

    return () => {
      active = false;
    };
    // Restore once, when the editor opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Uploaded files' links last until the editor closes.

  useEffect(() => {
    const urls = uploadUrls.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  // While playing, the playhead moves in real time; the preview keeps videos and sounds in step.

  useEffect(() => {
    if (!playing) return;

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const elapsed = (now - last) / 1000;
      last = now;
      setCurrentTime((previous) =>
        Math.min(draft.duration, previous + elapsed)
      );
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [playing, draft.duration]);

  const audio = draft.audio ?? [];

  useEffect(() => {
    if (currentTime >= draft.duration) {
      setPlaying(false);
    }
  }, [currentTime, draft.duration]);

  // Draft history.

  const updateDraft = (changes: Partial<EditorDraft>) => {
    setPast((previous) => [...previous.slice(-49), draft]);
    setFuture([]);
    setDraft((previous) => withDuration({ ...previous, ...changes }));
    setSaved(false);
  };

  // Dragging on the timeline: one undo step when it starts, then quiet changes.

  const beginChange = () => {
    setPast((previous) => [...previous.slice(-49), draft]);
    setFuture([]);
    setSaved(false);
  };

  const changeQuietly = (change: (draft: EditorDraft) => EditorDraft) => {
    setDraft((previous) => withDuration(change(previous)));
  };

  const handleClipChange = (timelineId: string, changes: Partial<TimelineClip>) =>
    changeQuietly((d) => ({
      ...d,
      clips: d.clips.map((clip) =>
        clip.timelineId === timelineId ? { ...clip, ...changes } : clip
      ),
    }));

  const handleTextChange = (id: string, changes: Partial<TextLayer>) =>
    changeQuietly((d) => ({
      ...d,
      textLayers: d.textLayers.map((layer) =>
        layer.id === id ? { ...layer, ...changes } : layer
      ),
    }));

  const handleAudioChange = (id: string, changes: Partial<AudioClip>) =>
    changeQuietly((d) => ({
      ...d,
      audio: (d.audio ?? []).map((sound) =>
        sound.id === id ? { ...sound, ...changes } : sound
      ),
    }));

  const handleAudioVolume = (id: string, value: number) =>
    updateDraft({
      audio: audio.map((sound) => (sound.id === id ? { ...sound, volume: value } : sound)),
    });

  // Filters, effects and transitions of the selected clip.

  // The clip these tools change: the selected one, else the one under the playhead.
  const styleTarget =
    draft.clips.find((clip) => clip.timelineId === selectedId) ??
    draft.clips.findLast(
      (clip) => currentTime >= clip.start && currentTime < clip.start + clip.length
    ) ??
    draft.clips[0];

  const handleClipStyle = (changes: Partial<TimelineClip>) => {
    if (!styleTarget) return;
    updateDraft({
      clips: draft.clips.map((clip) =>
        clip.timelineId === styleTarget.timelineId ? { ...clip, ...changes } : clip
      ),
    });
    setSelectedId(styleTarget.timelineId);
  };

  const handleFilterAll = (filter: TimelineClip["filter"]) =>
    updateDraft({ clips: draft.clips.map((clip) => ({ ...clip, filter })) });

  const seek = (time: number) =>
    setCurrentTime(Math.max(0, Math.min(draft.duration, time)));

  const handleUndo = () => {
    if (!past.length) return;

    const previous = past[past.length - 1];

    setFuture((items) => [draft, ...items]);
    setPast((items) => items.slice(0, -1));
    setDraft(previous);
    setSaved(false);
  };

  const handleRedo = () => {
    if (!future.length) return;

    setPast((items) => [...items, draft]);
    setDraft(future[0]);
    setFuture((items) => items.slice(1));
    setSaved(false);
  };

  // Save project.

  const saveDraft = (announce: boolean) => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(draft)
      );

      setSaved(true);
      if (announce) setMessage("Project saved successfully.");
    } catch {
      setMessage("Unable to save your project.");
    }
  };

  const handleSave = () => saveDraft(true);

  // Editing your own video saves by itself, a second after the last change.

  useEffect(() => {
    if (!source || !restored || saved) return;
    const timer = window.setTimeout(() => saveDraft(false), 1000);
    return () => window.clearTimeout(timer);
  });

  // Add your own files to the Uploads tab.

  const handleUpload = async (files: File[]) => {
    setUploading(true);
    const added: MediaClip[] = [];
    const failed: string[] = [];

    for (const file of files) {
      try {
        const clip = await importFile(file);
        if (clip.uploadId) {
          uploadUrls.current.set(clip.uploadId, clip.videoUrl ?? clip.audioUrl ?? clip.image);
        }
        added.push(clip);
      } catch {
        failed.push(file.name);
      }
    }

    setUploads((previous) => {
      const next = [...previous, ...added];
      try {
        localStorage.setItem(uploadsKey, JSON.stringify(next));
      } catch {
        setMessage("Your files were added, but could not be remembered for next time.");
      }
      return next;
    });
    setUploading(false);

    if (failed.length) {
      setMessage(`Could not add ${failed.join(", ")}. Use a video or picture file.`);
    } else if (added.length) {
      setMessage(
        `${added.length === 1 ? "1 file" : `${added.length} files`} added. Use + to put them on the timeline.`
      );
    }
  };

  // Add media to timeline.

  const handleAddClip = (clip: MediaClip) => {
    if (clip.kind === "audio") {
      // Sounds go on the audio lane at the playhead.
      const sound: AudioClip = {
        id: crypto.randomUUID(),
        name: clip.name,
        url: clip.audioUrl ?? "",
        uploadId: clip.uploadId,
        duration: clip.duration,
        start: currentTime,
        length: clip.duration,
        sourceOffset: 0,
        volume: 100,
      };
      updateDraft({ audio: [...audio, sound] });
      setSelection({ kind: "audio", id: sound.id });
      return;
    }

    const start = draft.clips.reduce(
      (max, item) => Math.max(max, item.start + item.length),
      0
    );

    const newClip: TimelineClip = {
      ...clip,
      timelineId: crypto.randomUUID(),
      start,
      length: clip.duration,
      sourceOffset: 0,
      speed: 1,
    };

    updateDraft({
      clips: [...draft.clips, newClip],
      duration: Math.max(
        draft.duration,
        start + clip.duration
      ),
    });

    setSelectedId(newClip.timelineId);
    setCurrentTime(start);
  };

  // Add text layer.

  const handleAddText = (text: string) => {
    const layer: TextLayer = {
      id: crypto.randomUUID(),
      text,
      start: currentTime,
      duration: 5,
    };

    updateDraft({ textLayers: [...draft.textLayers, layer] });
    setSelection({ kind: "text", id: layer.id });
  };

  const handleUpdateText = (id: string, text: string) =>
    updateDraft({
      textLayers: draft.textLayers.map((layer) =>
        layer.id === id ? { ...layer, text } : layer
      ),
    });

  const handleDeleteSelected = () => {
    if (selection?.kind === "text") {
      updateDraft({
        textLayers: draft.textLayers.filter((layer) => layer.id !== selection.id),
      });
    } else if (selection?.kind === "audio") {
      const sound = audio.find((item) => item.id === selection.id);
      updateDraft({ audio: audio.filter((item) => item.id !== selection.id) });
      if (sound?.song) setMessage("Song removed. Use Undo to bring it back.");
    } else if (selection?.kind === "clip") {
      updateDraft({
        clips: draft.clips.filter((clip) => clip.timelineId !== selection.id),
      });
    } else {
      return;
    }
    setSelection(null);
  };

  // Update video adjustments.

  const handleAdjustment = (
    key: AdjustmentKey,
    value: number
  ) => {
    updateDraft({
      adjustments: {
        ...draft.adjustments,
        [key]: value,
      },
    });
  };

  // Split and duplicate work on sounds too.

  const handleAudioAction = (action: TimelineAction, id: string) => {
    const sound = audio.find((item) => item.id === id);
    if (!sound) return;

    if (action === "Split") {
      const at = currentTime - sound.start;
      if (at <= 0 || at >= sound.length) {
        setMessage("Move the playhead inside the selected sound.");
        return;
      }
      const second: AudioClip = {
        ...sound,
        id: crypto.randomUUID(),
        start: currentTime,
        length: sound.length - at,
        sourceOffset: sound.sourceOffset + at,
      };
      updateDraft({
        audio: audio.flatMap((item) =>
          item.id === id ? [{ ...item, length: at }, second] : [item]
        ),
      });
      setSelection({ kind: "audio", id: second.id });
    } else if (action === "Duplicate") {
      const copy: AudioClip = {
        ...sound,
        id: crypto.randomUUID(),
        start: sound.start + sound.length,
      };
      updateDraft({ audio: [...audio, copy] });
      setSelection({ kind: "audio", id: copy.id });
    } else {
      setMessage(`${action} works on video clips. Select a video clip first.`);
    }
  };

  // Timeline editing operations.

  const handleTimelineAction = (action: TimelineAction) => {
    if (action === "Delete" && selection && selection.kind !== "clip") {
      handleDeleteSelected();
      return;
    }

    if (selection?.kind === "audio") {
      handleAudioAction(action, selection.id);
      return;
    }

    const selected = draft.clips.find(
      (clip) => clip.timelineId === selectedId
    );

    if (!selected) {
      setMessage("Please select a timeline clip.");
      return;
    }

    switch (action) {
      case "Delete": {
        updateDraft({
          clips: draft.clips.filter(
            (clip) => clip.timelineId !== selectedId
          ),
        });

        setSelectedId("");
        break;
      }

      case "Duplicate": {
        const copy: TimelineClip = {
          ...selected,
          timelineId: crypto.randomUUID(),
          start: draft.clips.reduce(
            (max, item) => Math.max(max, item.start + item.length),
            0
          ),
        };

        updateDraft({ clips: [...draft.clips, copy] });
        setSelectedId(copy.timelineId);
        setCurrentTime(copy.start);
        break;
      }

      case "Split": {
        const splitPoint = currentTime - selected.start;

        if (splitPoint <= 0 || splitPoint >= selected.length) {
          setMessage("Move the playhead inside the selected clip.");
          return;
        }

        const first: TimelineClip = {
          ...selected,
          length: splitPoint,
        };

        const second: TimelineClip = {
          ...selected,
          timelineId: crypto.randomUUID(),
          start: currentTime,
          length: selected.length - splitPoint,
          sourceOffset:
            (selected.sourceOffset ?? 0) +
            splitPoint * (selected.speed ?? 1),
        };

        updateDraft({
          clips: draft.clips.flatMap((clip) =>
            clip.timelineId === selectedId
              ? [first, second]
              : [clip]
          ),
        });

        setSelectedId(second.timelineId);
        break;
      }

      case "Replace": {
        updateDraft({
          clips: draft.clips.map((clip) =>
            clip.timelineId === selectedId
              ? {
                  ...clip,
                  id: selectedMedia.id,
                  name: selectedMedia.name,
                  image: selectedMedia.image,
                  videoUrl: selectedMedia.videoUrl,
                  sourceOffset: 0,
                }
              : clip
          ),
        });

        break;
      }

      case "Speed": {
        const value = window.prompt(
          "Enter playback speed (0.25 - 4)",
          String(selected.speed ?? 1)
        );

        if (value === null) return;

        const speed = Number(value);

        if (!Number.isFinite(speed) || speed < 0.25 || speed > 4) {
          setMessage("Enter a valid speed between 0.25 and 4.");
          return;
        }

        updateDraft({
          clips: draft.clips.map((clip) =>
            clip.timelineId === selectedId
              ? { ...clip, speed }
              : clip
          ),
        });

        setMessage(`Playback speed set to ${speed}x.`);
        break;
      }

      case "Reverse": {
        updateDraft({
          clips: draft.clips.map((clip) =>
            clip.timelineId === selectedId
              ? { ...clip, reversed: !clip.reversed }
              : clip
          ),
        });

        setMessage("Reverse setting updated.");
        break;
      }
    }
  };

  // Current preview frame.


  const handlePlayPause = () => {
    if (currentTime >= draft.duration) {
      setCurrentTime(0);
    }

    setPlaying((previous) => !previous);
  };

  const handlePreview = () => {
    setCurrentTime(0);
    setPlaying(true);
  };

  // Space plays and pauses; Delete removes what is selected on the timeline.

  const keys = useRef({ handlePlayPause, handleDeleteSelected });
  useEffect(() => {
    keys.current = { handlePlayPause, handleDeleteSelected };
  });

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;

      if (event.key === " " && !target?.closest("button")) {
        event.preventDefault();
        keys.current.handlePlayPause();
      } else if (event.key === "Delete" || event.key === "Backspace") {
        event.preventDefault();
        keys.current.handleDeleteSelected();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      className="
        flex min-h-dvh w-full flex-col
        bg-[#12121f] text-white
        xl:h-dvh xl:overflow-hidden
      "
    >
      {/* Header */}

      <EditorHeader
        title={draft.title}
        saved={saved}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        onTitleChange={(title) => updateDraft({ title })}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onSave={handleSave}
        onPreview={handlePreview}
        onRender={() => setShowRender(true)}
      />

      {/* Main Editor Layout */}

      <div
        className="
          flex min-h-0 flex-1 flex-col
          lg:flex-row
        "
      >
        <EditorSidebar
          activeTool={activeTool}
          onToolChange={setActiveTool}
        />

        <MediaPanel
          activeTool={activeTool}
          selectedMedia={selectedMedia.id}
          onSelectMedia={setSelectedMedia}
          onAddClip={handleAddClip}
          onAddText={handleAddText}
          onRatioChange={(aspectRatio) =>
            updateDraft({ aspectRatio })
          }
          uploads={uploads}
          uploading={uploading}
          onUpload={source ? handleUpload : undefined}
          selectedText={
            selection?.kind === "text"
              ? draft.textLayers.find((layer) => layer.id === selection.id)
              : undefined
          }
          onUpdateText={handleUpdateText}
          selectedAudio={
            selection?.kind === "audio"
              ? audio.find((sound) => sound.id === selection.id)
              : undefined
          }
          onAudioVolume={handleAudioVolume}
          selectedClip={styleTarget}
          onClipStyle={handleClipStyle}
          onFilterAll={handleFilterAll}
          defaultTransitionSeconds={DEFAULT_TRANSITION_SECONDS}
          onDeleteAudio={(id) => {
            updateDraft({ audio: audio.filter((sound) => sound.id !== id) });
            setSelection(null);
          }}
          onDeleteText={(id) => {
            updateDraft({
              textLayers: draft.textLayers.filter((layer) => layer.id !== id),
            });
            setSelection(null);
          }}
        />

        <div
          className="
            flex min-w-0 flex-1 flex-col
            xl:flex-row
          "
        >
          {/* Center Workspace */}

          <main
            className="
              flex min-h-0 min-w-0
              flex-1 flex-col bg-[#12121f]
            "
          >
            <VideoPreview
              draft={draft}
              currentTime={currentTime}
              playing={playing}
              volume={volume}
              onSeek={seek}
            />

            <PlaybackControls
              playing={playing}
              currentTime={currentTime}
              duration={draft.duration}
              volume={volume}
              aspectRatio={draft.aspectRatio}
              onPlayPause={handlePlayPause}
              onSeek={seek}
              onVolumeChange={setVolume}
              onRatioChange={(aspectRatio) =>
                updateDraft({ aspectRatio })
              }
            />

            <TimelineToolbar
              zoom={zoom}
              onZoomChange={setZoom}
              onAction={handleTimelineAction}
            />

            <VideoTimeline
              clips={draft.clips}
              textLayers={draft.textLayers}
              audio={audio}
              selection={selection}
              currentTime={currentTime}
              duration={Math.ceil(draft.duration + Math.max(10, draft.duration * 0.15))}
              zoom={zoom}
              onSeek={seek}
              onSelect={(next) => {
                setSelection(next);
                if (next?.kind === "text") setActiveTool("Text");
                if (next?.kind === "audio") setActiveTool("Audio");
              }}
              onDragStart={beginChange}
              onClipChange={handleClipChange}
              onTextChange={handleTextChange}
              onAudioChange={handleAudioChange}
            />
          </main>

          {/* Right Adjustment Panel */}

          <AdjustmentsPanel
            adjustments={draft.adjustments}
            onChange={handleAdjustment}
            onReset={() =>
              updateDraft({
                adjustments: {
                  brightness: 0,
                  contrast: 0,
                  saturation: 0,
                  hue: 0,
                  vignette: 0,
                  sharpness: 0,
                },
              })
            }
          />
        </div>
      </div>

      {/* Status Message */}

      {message && (
        <div
          role="status"
          className="
            fixed bottom-5 right-5 z-50
            flex max-w-[calc(100vw-40px)]
            items-center gap-4 rounded-xl
            border border-[#2a2a45]
            bg-[#242438] px-4 py-3
            text-sm shadow-xl
          "
        >
          {message}

          <button
            aria-label="Dismiss message"
            onClick={() => setMessage("")}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Render Modal */}

      {showRender && (
        <ExportDialog
          draft={draft}
          onClose={() => setShowRender(false)}
        />
      )}
    </div>
  );
}
