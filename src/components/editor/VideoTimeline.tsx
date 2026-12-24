"use client";

import { useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

import { Eye, EyeOff, Lock, Unlock, Video, Type, Music2 } from "lucide-react";

import { formatTime } from "./editor.data";

import type { AudioClip, TimelineClip, TextLayer } from "./editor.types";

export type TimelineItemKind = "clip" | "text" | "audio";

export interface TimelineSelection {
  kind: TimelineItemKind;
  id: string;
}

interface VideoTimelineProps {
  clips: TimelineClip[];
  textLayers: TextLayer[];
  audio: AudioClip[];
  selection: TimelineSelection | null;
  currentTime: number;
  /** Seconds shown on the timeline; longer than the project, to leave room to drag. */
  duration: number;
  zoom: number;
  onSeek: (time: number) => void;
  onSelect: (selection: TimelineSelection | null) => void;
  /** A drag is starting: the parent records an undo step once, before the changes. */
  onDragStart: () => void;
  onClipChange: (timelineId: string, changes: Partial<TimelineClip>) => void;
  onTextChange: (id: string, changes: Partial<TextLayer>) => void;
  onAudioChange: (id: string, changes: Partial<AudioClip>) => void;
}

type DragMode = "move" | "trim-start" | "trim-end";

interface Drag {
  kind: TimelineItemKind;
  id: string;
  mode: DragMode;
  pointerX: number;
  secondsPerPixel: number;
  start: number;
  length: number;
  offset: number;
  speed: number;
  /** Longest the item can be from its offset, in timeline seconds. */
  maxLength: number;
  /** The other items' edges, the playhead and 0: places the dragged edge snaps to. */
  edges: number[];
  moved: boolean;
}

const MIN_LENGTH = 0.5;
const SNAP_PIXELS = 8;
const DRAG_PIXELS = 3;

const trackItems = [
  { name: "Video", icon: Video },
  { name: "Text", icon: Type },
  { name: "Audio", icon: Music2 },
] as const;

const waveform = Array.from({ length: 160 }, (_, i) => 5 + Math.abs(Math.sin(i * 0.91)) * 16);

function Lane({ hidden, height = 53, children }: { hidden: boolean; height?: number; children: ReactNode }) {
  return (
    <div
      style={{ height }}
      className={`relative overflow-hidden border-b border-[#2a2a45] ${hidden ? "opacity-20" : ""}`}
    >
      {children}
    </div>
  );
}

function TrimHandles({
  onTrim,
}: {
  onTrim: (event: ReactPointerEvent<HTMLElement>, mode: DragMode) => void;
}) {
  const style =
    "absolute inset-y-0 z-10 w-2 cursor-ew-resize bg-white/0 hover:bg-white/40 group-data-[selected=true]:bg-white/30";
  return (
    <>
      <span aria-hidden onPointerDown={(e) => onTrim(e, "trim-start")} className={`${style} left-0 rounded-l-md`} />
      <span aria-hidden onPointerDown={(e) => onTrim(e, "trim-end")} className={`${style} right-0 rounded-r-md`} />
    </>
  );
}

/** Snap `value` to the nearest edge within `range`, or keep it. */
function snapTo(value: number, edges: number[], range: number) {
  let best = value;
  let distance = range;
  for (const edge of edges) {
    const gap = Math.abs(edge - value);
    if (gap < distance) {
      best = edge;
      distance = gap;
    }
  }
  return best;
}

export default function VideoTimeline({
  clips,
  textLayers,
  audio,
  selection,
  currentTime,
  duration,
  zoom,
  onSeek,
  onSelect,
  onDragStart,
  onClipChange,
  onTextChange,
  onAudioChange,
}: VideoTimelineProps) {
  const [hiddenTracks, setHiddenTracks] = useState<string[]>([]);
  const [lockedTracks, setLockedTracks] = useState<string[]>([]);
  const lanesRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);

  const step = duration > 600 ? 60 : duration > 120 ? 30 : 10;
  const markers = Array.from({ length: Math.floor(duration / step) + 1 }, (_, i) => i * step);

  const percent = (seconds: number) => `${(seconds / duration) * 100}%`;

  const toggleTrack = (name: string, values: string[], setter: (values: string[]) => void) => {
    setter(values.includes(name) ? values.filter((item) => item !== name) : [...values, name]);
  };

  const timeAt = (clientX: number) => {
    const rect = lanesRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 0;
    return Math.max(0, Math.min(duration, ((clientX - rect.left) / rect.width) * duration));
  };

  const edgesExcept = (kind: TimelineItemKind, id: string) => {
    const edges = [0, currentTime];
    for (const clip of clips) {
      if (kind === "clip" && clip.timelineId === id) continue;
      edges.push(clip.start, clip.start + clip.length);
    }
    for (const layer of textLayers) {
      if (kind === "text" && layer.id === id) continue;
      edges.push(layer.start, layer.start + layer.duration);
    }
    for (const sound of audio) {
      if (kind === "audio" && sound.id === id) continue;
      edges.push(sound.start, sound.start + sound.length);
    }
    return edges;
  };

  const beginDrag = (
    event: ReactPointerEvent<HTMLElement>,
    item: Omit<Drag, "pointerX" | "secondsPerPixel" | "edges" | "moved">,
    lane: string,
  ) => {
    if (event.button !== 0) return;
    event.stopPropagation();
    onSelect({ kind: item.kind, id: item.id });
    if (lockedTracks.includes(lane)) return;
    const width = lanesRef.current?.getBoundingClientRect().width ?? 0;
    if (width === 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      ...item,
      pointerX: event.clientX,
      secondsPerPixel: duration / width,
      edges: edgesExcept(item.kind, item.id),
      moved: false,
    };
  };

  const moveDrag = (event: ReactPointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    const pixels = event.clientX - d.pointerX;
    if (!d.moved) {
      if (Math.abs(pixels) < DRAG_PIXELS) return;
      d.moved = true;
      onDragStart();
    }
    const delta = pixels * d.secondsPerPixel;
    const range = SNAP_PIXELS * d.secondsPerPixel;
    const minStart = 0;

    if (d.mode === "move") {
      let start = Math.max(minStart, d.start + delta);
      const snappedStart = snapTo(start, d.edges, range);
      const snappedEnd = snapTo(start + d.length, d.edges, range) - d.length;
      start = snappedStart !== start ? snappedStart : snappedEnd !== start ? snappedEnd : start;
      apply(d, { start: Math.max(minStart, start) });
      return;
    }

    if (d.mode === "trim-end") {
      const end = snapTo(d.start + d.length + delta, d.edges, range);
      const length = Math.min(d.maxLength, Math.max(MIN_LENGTH, end - d.start));
      apply(d, { length });
      return;
    }

    // trim-start: the end stays put; the source starts later or earlier.
    // A video cannot start before its first frame; a picture or text can grow freely.
    const end = d.start + d.length;
    const hasSource = Number.isFinite(d.maxLength);
    const earliest = hasSource ? Math.max(minStart, d.start - d.offset / d.speed) : minStart;
    const start = Math.min(end - MIN_LENGTH, Math.max(earliest, snapTo(d.start + delta, d.edges, range)));
    apply(d, {
      start,
      length: end - start,
      ...(hasSource && { offset: d.offset + (start - d.start) * d.speed }),
    });
  };

  const apply = (d: Drag, next: { start?: number; length?: number; offset?: number }) => {
    if (d.kind === "clip") {
      onClipChange(d.id, {
        ...(next.start !== undefined && { start: next.start }),
        ...(next.length !== undefined && { length: next.length }),
        ...(next.offset !== undefined && { sourceOffset: next.offset }),
      });
    } else if (d.kind === "text") {
      onTextChange(d.id, {
        ...(next.start !== undefined && { start: next.start }),
        ...(next.length !== undefined && { duration: next.length }),
      });
    } else {
      onAudioChange(d.id, {
        ...(next.start !== undefined && { start: next.start }),
        ...(next.length !== undefined && { length: next.length }),
        ...(next.offset !== undefined && { sourceOffset: next.offset }),
      });
    }
  };

  const endDrag = (event: ReactPointerEvent<HTMLElement>) => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved) onSeek(timeAt(event.clientX));
  };

  const beginClipDrag = (event: ReactPointerEvent<HTMLElement>, clip: TimelineClip, mode: DragMode) => {
    const offset = clip.sourceOffset ?? 0;
    const speed = clip.speed ?? 1;
    const isVideo = Boolean(clip.videoUrl) || clip.kind === "video";
    beginDrag(
      event,
      {
        kind: "clip",
        id: clip.timelineId,
        mode,
        start: clip.start,
        length: clip.length,
        offset,
        speed,
        maxLength: isVideo ? (clip.duration - offset) / speed : Infinity,
      },
      "Video",
    );
  };

  const beginTextDrag = (event: ReactPointerEvent<HTMLElement>, layer: TextLayer, mode: DragMode) =>
    beginDrag(
      event,
      {
        kind: "text",
        id: layer.id,
        mode,
        start: layer.start,
        length: layer.duration,
        offset: 0,
        speed: 1,
        maxLength: Infinity,
      },
      "Text",
    );

  const beginAudioDrag = (event: ReactPointerEvent<HTMLElement>, sound: AudioClip, mode: DragMode) =>
    beginDrag(
      event,
      {
        kind: "audio",
        id: sound.id,
        mode,
        start: sound.start,
        length: sound.length,
        offset: sound.sourceOffset,
        speed: 1,
        maxLength: sound.duration - sound.sourceOffset,
      },
      "Audio",
    );

  // Sounds that overlap go on separate rows of the audio lane, so each stays visible.
  const audioRows = useMemo(() => {
    const rowEnds: number[] = [];
    const rows = new Map<string, number>();
    for (const sound of [...audio].sort((a, b) => a.start - b.start)) {
      let row = rowEnds.findIndex((end) => end <= sound.start + 0.01);
      if (row === -1) row = rowEnds.push(0) - 1;
      rowEnds[row] = sound.start + sound.length;
      rows.set(sound.id, row);
    }
    return { rows, count: Math.max(1, rowEnds.length) };
  }, [audio]);
  const audioLaneHeight = audioRows.count * 44 + 9;

  const isSelected = (kind: TimelineItemKind, id: string) =>
    selection?.kind === kind && selection.id === id;

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => moveDrag(event);
  const onPointerUp = (event: ReactPointerEvent<HTMLElement>) => endDrag(event);

  return (
    <div className="flex max-h-[300px] min-h-[180px] shrink-0 overflow-y-auto border-t border-[#2a2a45] bg-[#16162a]">
      {/* Track Labels */}

      <div className="w-[104px] shrink-0 pt-[18px]">
        {trackItems.map(({ name, icon: Icon }) => (
          <div
            key={name}
            style={{ height: name === "Audio" ? audioLaneHeight : 53 }}
            className="flex items-center gap-1.5 border-b border-[#2a2a45] px-3 text-xs text-[#a7a5b2]"
          >
            <button
              aria-label={`Toggle ${name} track visibility`}
              onClick={() => toggleTrack(name, hiddenTracks, setHiddenTracks)}
            >
              {hiddenTracks.includes(name) ? <EyeOff size={13} /> : <Eye size={13} />}
            </button>

            <button
              aria-label={`Toggle ${name} track lock`}
              onClick={() => toggleTrack(name, lockedTracks, setLockedTracks)}
            >
              {lockedTracks.includes(name) ? <Lock size={13} /> : <Unlock size={13} />}
            </button>

            <Icon size={13} />
            {name}
          </div>
        ))}
      </div>

      {/* Scrollable Timeline */}

      <div className="min-w-0 flex-1 overflow-x-auto">
        <div style={{ width: `${zoom * 100}%` }} className="relative min-w-[400px] pr-3">
          {/* Time Ruler */}

          <div
            onClick={(event) => onSeek(timeAt(event.clientX))}
            className="relative h-[18px] cursor-crosshair border-b border-[#2a2a45] text-[10px] text-[#a7a5b2]"
          >
            {markers.map((marker) => (
              <span
                key={marker}
                style={{ left: percent(marker) }}
                className="absolute top-1 -translate-x-1/2 whitespace-nowrap first:translate-x-0"
              >
                {formatTime(marker)}
              </span>
            ))}
          </div>

          <div
            ref={lanesRef}
            onPointerDown={(event) => {
              if (event.button !== 0) return;
              onSelect(null);
              onSeek(timeAt(event.clientX));
            }}
          >
            {/* Video Track */}

            <Lane hidden={hiddenTracks.includes("Video")}>
              {clips.map((clip) => {
                return (
                  <div
                    key={clip.timelineId}
                    role="button"
                    tabIndex={0}
                    aria-label={`${clip.name}, ${formatTime(clip.start)} to ${formatTime(clip.start + clip.length)}`}
                    data-selected={isSelected("clip", clip.timelineId)}
                    onPointerDown={(e) => beginClipDrag(e, clip, "move")}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                    style={{ left: percent(clip.start), width: percent(clip.length) }}
                    className={`group absolute top-1 h-[44px] cursor-grab touch-none select-none overflow-hidden rounded-md border-2 bg-[#1e1e32] active:cursor-grabbing ${
                      isSelected("clip", clip.timelineId) ? "z-[5] border-[#a855f7]" : "border-[#2a2a45]"
                    }`}
                  >
                    {clip.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={clip.image}
                        alt=""
                        draggable={false}
                        className="pointer-events-none h-full w-full object-cover opacity-80"
                      />
                    )}
                    {clip.transition && clip.transition.type !== "none" && (
                      <span
                        aria-hidden
                        style={{ width: `${Math.min(100, (clip.transition.duration / clip.length) * 100)}%` }}
                        className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#ec4899]/70 to-transparent"
                      />
                    )}
                    <span className="pointer-events-none absolute bottom-0.5 left-2 max-w-[calc(100%-16px)] truncate rounded bg-black/60 px-1 text-[10px]">
                      {clip.name}
                      {clip.filter && clip.filter !== "none" && " · filter"}
                      {clip.effect && clip.effect !== "none" && " · effect"}
                    </span>
                    <TrimHandles onTrim={(e, mode) => beginClipDrag(e, clip, mode)} />
                  </div>
                );
              })}
            </Lane>

            {/* Text Track */}

            <Lane hidden={hiddenTracks.includes("Text")}>
              {textLayers.map((layer) => {
                return (
                  <div
                    key={layer.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Text "${layer.text}", ${formatTime(layer.start)} to ${formatTime(layer.start + layer.duration)}`}
                    data-selected={isSelected("text", layer.id)}
                    onPointerDown={(e) => beginTextDrag(e, layer, "move")}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                    style={{ left: percent(layer.start), width: percent(layer.duration) }}
                    className={`group absolute top-2 flex h-9 cursor-grab touch-none select-none items-center gap-2 overflow-hidden rounded-[14px] border-2 bg-[#a855f7]/25 px-3 text-xs active:cursor-grabbing ${
                      isSelected("text", layer.id) ? "z-[5] border-white" : "border-[#a855f7]"
                    }`}
                  >
                    <Type size={13} className="pointer-events-none shrink-0 text-[#a855f7]" />
                    <span className="pointer-events-none truncate">{layer.text}</span>
                    <TrimHandles onTrim={(e, mode) => beginTextDrag(e, layer, mode)} />
                  </div>
                );
              })}
            </Lane>

            {/* Audio Track */}

            <Lane hidden={hiddenTracks.includes("Audio")} height={audioLaneHeight}>
              {audio.map((sound) => (
                <div
                  key={sound.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${sound.name}, ${formatTime(sound.start)} to ${formatTime(sound.start + sound.length)}`}
                  data-selected={isSelected("audio", sound.id)}
                  onPointerDown={(e) => beginAudioDrag(e, sound, "move")}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                  style={{
                    left: percent(sound.start),
                    width: percent(sound.length),
                    top: 8 + (audioRows.rows.get(sound.id) ?? 0) * 44,
                  }}
                  className={`group absolute flex h-9 cursor-grab touch-none select-none items-center gap-px overflow-hidden rounded-[14px] border-2 px-3 active:cursor-grabbing ${
                    sound.song ? "bg-[#251c3e]" : "bg-[#16323a]"
                  } ${
                    isSelected("audio", sound.id)
                      ? "z-[5] border-white"
                      : sound.song
                        ? "border-[#59318a]"
                        : "border-[#1f6f7a]"
                  }`}
                >
                  {waveform.map((height, i) => (
                    <span
                      key={i}
                      style={{ height: `${(height * Math.max(0.15, sound.volume / 100))}px` }}
                      className={`pointer-events-none w-[3px] min-w-px rounded-full ${
                        sound.start + (i / waveform.length) * sound.length < currentTime
                          ? "bg-[#ec4899]"
                          : sound.song
                            ? "bg-[#a855f7]/70"
                            : "bg-[#22d3ee]/60"
                      }`}
                    />
                  ))}
                  <span className="pointer-events-none absolute left-3 top-0.5 max-w-[calc(100%-24px)] truncate text-[10px] text-white/80">
                    {sound.name}
                    {!sound.url && " (file missing)"}
                  </span>
                  <TrimHandles onTrim={(e, mode) => beginAudioDrag(e, sound, mode)} />
                </div>
              ))}
            </Lane>
          </div>

          {/* Playhead */}

          <div
            style={{ left: percent(currentTime) }}
            className="pointer-events-none absolute bottom-0 top-[18px] z-20 w-[2px] bg-[#ec4899]"
          >
            <span className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#ec4899] px-2 py-0.5 text-xs font-semibold">
              {formatTime(currentTime)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
