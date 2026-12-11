
"use client";

import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize2,
} from "lucide-react";

import { formatTime } from "./editor.data";
import type { AspectRatio } from "./editor.types";

interface PlaybackControlsProps {
  playing: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  aspectRatio: AspectRatio;
  onPlayPause: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onRatioChange: (ratio: AspectRatio) => void;
}

export default function PlaybackControls({
  playing,
  currentTime,
  duration,
  volume,
  aspectRatio,
  onPlayPause,
  onSeek,
  onVolumeChange,
  onRatioChange,
}: PlaybackControlsProps) {
  const handleFullscreen = async () => {
    const element = document.getElementById(
      "editor-video-preview"
    );

    if (!element) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await element.requestFullscreen();
      }
    } catch {
      // Fullscreen may be unavailable on some devices.
    }
  };

  return (
    <div
      className="
        flex min-h-14 flex-wrap items-center
        gap-4 px-3 py-3 lg:px-5
      "
    >
      <button
        aria-label={playing ? "Pause" : "Play"}
        onClick={onPlayPause}
      >
        {playing ? <Pause size={22} /> : <Play size={22} />}
      </button>

      <button
        aria-label="Go back five seconds"
        onClick={() => onSeek(Math.max(0, currentTime - 5))}
        className="text-[#a7a5b2]"
      >
        <SkipBack size={18} />
      </button>

      <button
        aria-label="Go forward five seconds"
        onClick={() =>
          onSeek(Math.min(duration, currentTime + 5))
        }
        className="text-[#a7a5b2]"
      >
        <SkipForward size={18} />
      </button>

      <span className="whitespace-nowrap text-sm text-[#a7a5b2]">
        {formatTime(currentTime)} / {formatTime(duration)}
      </span>

      <div className="flex items-center gap-2">
        <button
          aria-label="Toggle mute"
          onClick={() => onVolumeChange(volume ? 0 : 65)}
          className="text-[#a7a5b2]"
        >
          {volume ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>

        <input
          aria-label="Volume"
          type="range"
          min={0}
          max={100}
          value={volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          className="h-[6px] w-24 accent-[#a855f7]"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <select
          value={aspectRatio}
          onChange={(e) => onRatioChange(e.target.value as AspectRatio)}
          className="
            h-[30px] rounded-[14px]
            border border-[#2a2a45]
            bg-[#1e1e32] px-3 text-xs
            font-medium outline-none
          "
        >
          <option>16:9</option>
          <option>9:16</option>
          <option>1:1</option>
          <option>4:5</option>
        </select>

        <button
          aria-label="Fullscreen preview"
          onClick={handleFullscreen}
          className="
            flex size-8 items-center
            justify-center rounded-[14px]
            border border-[#2a2a45]
            bg-[#1e1e32] text-[#a7a5b2]
          "
        >
          <Maximize2 size={15} />
        </button>
      </div>
    </div>
  );
}
