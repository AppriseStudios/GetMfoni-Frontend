
"use client";

import { useState } from "react";

import {
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Video,
  Type,
  Music2,
} from "lucide-react";

import { formatTime } from "./editor.data";

import type {
  TimelineClip,
  TextLayer,
} from "./editor.types";

interface VideoTimelineProps {
  clips: TimelineClip[];
  textLayers: TextLayer[];
  selectedId: string;
  currentTime: number;
  duration: number;
  zoom: number;
  onSeek: (time: number) => void;
  onSelectClip: (id: string) => void;
}

const trackItems = [
  { name: "Video", icon: Video },
  { name: "Text", icon: Type },
  { name: "Audio", icon: Music2 },
] as const;

export default function VideoTimeline({
  clips,
  textLayers,
  selectedId,
  currentTime,
  duration,
  zoom,
  onSeek,
  onSelectClip,
}: VideoTimelineProps) {
  const [hiddenTracks, setHiddenTracks] = useState<string[]>([]);
  const [lockedTracks, setLockedTracks] = useState<string[]>([]);

  const markers = [
    ...Array.from(
      { length: Math.floor(duration / 30) + 1 },
      (_, i) => i * 30
    ),
  ];

  if (markers[markers.length - 1] !== duration) {
    markers.push(duration);
  }

  const waveform = Array.from(
    { length: 120 },
    (_, i) => 5 + Math.abs(Math.sin(i * 0.91)) * 16
  );

  const toggleTrack = (
    name: string,
    values: string[],
    setter: (values: string[]) => void
  ) => {
    setter(
      values.includes(name)
        ? values.filter((item) => item !== name)
        : [...values, name]
    );
  };

  return (
    <div
      className="
        flex h-[180px] shrink-0
        border-t border-[#2a2a45]
        bg-[#16162a]
      "
    >
      {/* Track Labels */}

      <div className="w-[104px] shrink-0 pt-[18px]">
        {trackItems.map(({ name, icon: Icon }) => (
          <div
            key={name}
            className="
              flex h-[53px] items-center
              gap-1.5 border-b
              border-[#2a2a45] px-3
              text-xs text-[#a7a5b2]
            "
          >
            <button
              aria-label={`Toggle ${name} track visibility`}
              onClick={() =>
                toggleTrack(name, hiddenTracks, setHiddenTracks)
              }
            >
              {hiddenTracks.includes(name)
                ? <EyeOff size={13} />
                : <Eye size={13} />}
            </button>

            <button
              aria-label={`Toggle ${name} track lock`}
              onClick={() =>
                toggleTrack(name, lockedTracks, setLockedTracks)
              }
            >
              {lockedTracks.includes(name)
                ? <Lock size={13} />
                : <Unlock size={13} />}
            </button>

            <Icon size={13} />
            {name}
          </div>
        ))}
      </div>

      {/* Scrollable Timeline */}

      <div className="min-w-0 flex-1 overflow-x-auto">
        <div
          style={{ width: `${zoom * 100}%` }}
          className="relative min-w-[400px] pr-3"
        >
          {/* Time Ruler */}

          <div
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();

              const position =
                (event.clientX - rect.left) / rect.width;

              onSeek(
                Math.max(0, Math.min(duration, position * duration))
              );
            }}
            className="
              relative h-[18px] cursor-crosshair
              border-b border-[#2a2a45]
              text-[10px] text-[#a7a5b2]
            "
          >
            {markers.map((marker) => (
              <span
                key={marker}
                style={{ left: `${(marker / duration) * 100}%` }}
                className="
                  absolute top-1
                  -translate-x-1/2 whitespace-nowrap
                "
              >
                {formatTime(marker)}
              </span>
            ))}
          </div>

          {/* Video Track */}

          <div
            className={`
              relative h-[53px] border-b
              border-[#2a2a45] py-1
              ${hiddenTracks.includes("Video") ? "opacity-20" : ""}
            `}
          >
            {clips.map((clip) => (
              <button
                key={clip.timelineId}
                disabled={lockedTracks.includes("Video")}
                onClick={() => {
                  onSelectClip(clip.timelineId);
                  onSeek(clip.start);
                }}
                style={{
                  left: `${(clip.start / duration) * 100}%`,
                  width: `calc(${(clip.length / duration) * 100}% - 3px)`,
                }}
                className={`
                  absolute top-1 h-[44px]
                  overflow-hidden rounded-md border
                  ${
                    selectedId === clip.timelineId
                      ? "border-[#a855f7]"
                      : "border-[#2a2a45]"
                  }
                `}
              >
                <img
                  src={clip.image}
                  alt={clip.name}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Text Track */}

          <div
            className={`
              relative h-[53px] border-b
              border-[#2a2a45]
              ${hiddenTracks.includes("Text") ? "opacity-20" : ""}
            `}
          >
            {textLayers.map((layer) => (
              <div
                key={layer.id}
                style={{
                  left: `${(layer.start / duration) * 100}%`,
                  width: `${(layer.duration / duration) * 100}%`,
                }}
                className="
                  absolute top-2 flex h-9
                  items-center gap-2 overflow-hidden
                  rounded-[14px] border
                  border-[#a855f7] bg-[#a855f7]/25
                  px-3 text-xs
                "
              >
                <Type
                  size={13}
                  className="shrink-0 text-[#a855f7]"
                />

                <span className="truncate">{layer.text}</span>
              </div>
            ))}
          </div>

          {/* Audio Track */}

          <div
            className={`
              flex h-[53px] items-center
              ${hiddenTracks.includes("Audio") ? "opacity-20" : ""}
            `}
          >
            <div
              className="
                flex h-9 w-full items-center
                overflow-hidden rounded-[14px]
                border border-[#59318a]
                bg-[#251c3e] px-3
              "
            >
              <div className="flex w-[65%] items-center gap-px">
                {waveform.map((height, i) => (
                  <span
                    key={i}
                    style={{ height: `${height}px` }}
                    className={`
                      w-[3px] min-w-px rounded-full
                      ${
                        i / waveform.length < currentTime / duration
                          ? "bg-[#ec4899]"
                          : "bg-[#a855f7]/70"
                      }
                    `}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Playhead */}

          <div
            style={{ left: `${(currentTime / duration) * 100}%` }}
            className="
              pointer-events-none absolute
              bottom-0 top-[18px] z-20
              w-[2px] bg-[#ec4899]
            "
          >
            <span
              className="
                absolute -top-5 left-1/2
                -translate-x-1/2 whitespace-nowrap
                rounded-md bg-[#ec4899]
                px-2 py-0.5 text-xs font-semibold
              "
            >
              {formatTime(currentTime)}.00
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
