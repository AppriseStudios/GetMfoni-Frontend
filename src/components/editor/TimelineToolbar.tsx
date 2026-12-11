
"use client";

import {
  Scissors,
  Trash2,
  Copy,
  Replace,
  Gauge,
  Rewind,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from "lucide-react";

export type TimelineAction =
  | "Split"
  | "Delete"
  | "Duplicate"
  | "Replace"
  | "Speed"
  | "Reverse";

interface TimelineToolbarProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  onAction: (action: TimelineAction) => void;
}

const actions = [
  { label: "Split", icon: Scissors },
  { label: "Delete", icon: Trash2 },
  { label: "Duplicate", icon: Copy },
  { label: "Replace", icon: Replace },
  { label: "Speed", icon: Gauge },
  { label: "Reverse", icon: Rewind },
] as const;

export default function TimelineToolbar({
  zoom,
  onZoomChange,
  onAction,
}: TimelineToolbarProps) {
  return (
    <div
      className="
        flex min-h-[49px] shrink-0
        flex-wrap items-center gap-3
        border-t border-[#2a2a45]
        bg-[#16162a] px-3 py-2.5 lg:px-5
      "
    >
      {actions.map(({ label, icon: Icon }) => (
        <button
          key={label}
          onClick={() => onAction(label)}
          className="
            flex shrink-0 items-center
            gap-[6px] text-xs font-medium
            text-[#a7a5b2] hover:text-white
          "
        >
          <Icon size={13} />
          {label}
        </button>
      ))}

      <div className="ml-auto flex items-center gap-2">
        <button
          aria-label="Zoom out"
          onClick={() => onZoomChange(Math.max(1, zoom - 0.25))}
        >
          <ZoomOut size={14} className="text-[#a7a5b2]" />
        </button>

        <input
          aria-label="Timeline zoom"
          type="range"
          min={1}
          max={3}
          step={0.25}
          value={zoom}
          onChange={(e) => onZoomChange(Number(e.target.value))}
          className="h-[6px] w-24 accent-[#a855f7]"
        />

        <button
          aria-label="Zoom in"
          onClick={() => onZoomChange(Math.min(3, zoom + 0.25))}
        >
          <ZoomIn size={14} className="text-[#a7a5b2]" />
        </button>

        <button
          aria-label="Reset timeline zoom"
          onClick={() => onZoomChange(1)}
          className="
            flex size-7 items-center
            justify-center rounded-full
            border border-[#2a2a45]
            bg-[#1e1e32] text-[#a7a5b2]
          "
        >
          <Maximize2 size={13} />
        </button>
      </div>
    </div>
  );
}
