
"use client";

import {
  useEffect,
  useState,
} from "react";

import { X, Film } from "lucide-react";

import EditorHeader from "./EditorHeader";
import EditorSidebar from "./EditorSidebar";
import MediaPanel from "./MediaPanel";
import VideoPreview from "./VideoPreview";
import PlaybackControls from "./PlaybackControls";
import TimelineToolbar from "./TimelineToolbar";
import VideoTimeline from "./VideoTimeline";
import AdjustmentsPanel from "./AdjustmentsPanel";

import type { TimelineAction } from "./TimelineToolbar";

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
  MediaClip,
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

export default function VideoEditor() {
  const [draft, setDraft] =
    useState<EditorDraft>(initialDraft);

  const [past, setPast] = useState<EditorDraft[]>([]);
  const [future, setFuture] = useState<EditorDraft[]>([]);

  const [activeTool, setActiveTool] =
    useState<EditorTool>("Media");

  const [selectedMedia, setSelectedMedia] =
    useState<MediaClip>(mediaClips[0]);

  const [selectedId, setSelectedId] =
    useState("timeline-1");

  const [currentTime, setCurrentTime] = useState(12);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(65);
  const [zoom, setZoom] = useState(1);
  const [saved, setSaved] = useState(false);
  const [showRender, setShowRender] = useState(false);
  const [message, setMessage] = useState("");

  // Restore saved editor draft.

  useEffect(() => {
    try {
      const stored = localStorage.getItem(EDITOR_STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored) as EditorDraft;

        if (Array.isArray(parsed.clips) && parsed.duration > 0) {
          setDraft(parsed);
          setSelectedId(parsed.clips[0]?.timelineId ?? "");
          setSaved(true);
        }
      }
    } catch {
      setMessage("Unable to restore your editor draft.");
    }
  }, []);

  // Simulated preview playback.

  useEffect(() => {
    if (!playing) return;

    const interval = window.setInterval(() => {
      setCurrentTime((previous) =>
        Math.min(draft.duration, previous + 0.1)
      );
    }, 100);

    return () => window.clearInterval(interval);
  }, [playing, draft.duration]);

  useEffect(() => {
    if (currentTime >= draft.duration) {
      setPlaying(false);
    }
  }, [currentTime, draft.duration]);

  // Draft history.

  const updateDraft = (changes: Partial<EditorDraft>) => {
    setPast((previous) => [...previous.slice(-49), draft]);
    setFuture([]);
    setDraft((previous) => ({ ...previous, ...changes }));
    setSaved(false);
  };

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

  const handleSave = () => {
    try {
      localStorage.setItem(
        EDITOR_STORAGE_KEY,
        JSON.stringify(draft)
      );

      setSaved(true);
      setMessage("Project saved successfully.");
    } catch {
      setMessage("Unable to save your project.");
    }
  };

  // Add media to timeline.

  const handleAddClip = (clip: MediaClip) => {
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
    const start = Math.min(
      currentTime,
      Math.max(0, draft.duration - 1)
    );

    updateDraft({
      textLayers: [
        ...draft.textLayers,
        {
          id: crypto.randomUUID(),
          text,
          start,
          duration: Math.min(10, draft.duration - start),
        },
      ],
    });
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

  // Timeline editing operations.

  const handleTimelineAction = (action: TimelineAction) => {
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
        handleAddClip({
          ...selected,
          duration: selected.length,
        });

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

  const currentClip = draft.clips.find(
    (clip) =>
      currentTime >= clip.start &&
      currentTime < clip.start + clip.length
  );

  const previewImage =
    currentClip?.image ?? selectedMedia.image;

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
              image={previewImage}
              currentTime={currentTime}
              duration={draft.duration}
              adjustments={draft.adjustments}
              aspectRatio={draft.aspectRatio}
              onSeek={setCurrentTime}
            />

            <PlaybackControls
              playing={playing}
              currentTime={currentTime}
              duration={draft.duration}
              volume={volume}
              aspectRatio={draft.aspectRatio}
              onPlayPause={handlePlayPause}
              onSeek={setCurrentTime}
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
              selectedId={selectedId}
              currentTime={currentTime}
              duration={draft.duration}
              zoom={zoom}
              onSeek={setCurrentTime}
              onSelectClip={setSelectedId}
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
        <div
          className="
            fixed inset-0 z-50 flex
            items-center justify-center
            bg-black/70 p-4 backdrop-blur-sm
          "
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="render-title"
            className="
              relative w-full max-w-md
              rounded-2xl border border-[#2a2a45]
              bg-[#1e1e32] p-6 text-center
            "
          >
            <button
              aria-label="Close render dialog"
              onClick={() => setShowRender(false)}
              className="
                absolute right-4 top-4
                text-[#a7a5b2]
              "
            >
              <X size={20} />
            </button>

            <div
              className="
                mx-auto mb-4 flex size-14
                items-center justify-center
                rounded-full
                bg-gradient-to-br
                from-[#a855f7] to-[#ec4899]
              "
            >
              <Film size={25} />
            </div>

            <h2
              id="render-title"
              className="text-xl font-bold"
            >
              Render Video
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#a7a5b2]">
              Your editor configuration is ready.
              Connect the Rotor video generation API
              to render the final music video.
            </p>

            <button
              onClick={() => {
                handleSave();
                setShowRender(false);
              }}
              className="
                mt-6 w-full rounded-full
                bg-gradient-to-r
                from-[#a855f7] to-[#ec4899]
                py-3 text-sm font-semibold
              "
            >
              Save Project Draft
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
