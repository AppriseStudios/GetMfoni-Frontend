
"use client";

import type {
  Adjustments,
  AspectRatio,
} from "./editor.types";

interface VideoPreviewProps {
  image: string;
  currentTime: number;
  duration: number;
  adjustments: Adjustments;
  aspectRatio: AspectRatio;
  overlayText?: string;
  onSeek: (time: number) => void;
}

export default function VideoPreview({
  image,
  currentTime,
  duration,
  adjustments,
  aspectRatio,
  overlayText = "GetMfoni",
  onSeek,
}: VideoPreviewProps) {
  const progress =
    duration > 0 ? (currentTime / duration) * 100 : 0;

  const filter = `
    brightness(${100 + adjustments.brightness}%)
    contrast(${100 + adjustments.contrast}%)
    saturate(${100 + adjustments.saturation}%)
    hue-rotate(${adjustments.hue}deg)
  `;

  return (
    <div
      className="
        flex min-h-[240px] flex-1
        items-center justify-center
        px-3 pt-3
        lg:min-h-[360px] lg:px-5 lg:pt-5
      "
    >
      <div
        id="editor-video-preview"
        style={{
          aspectRatio:
            aspectRatio === "16:9"
              ? undefined
              : aspectRatio.replace(":", "/"),
        }}
        className={`
          relative w-full overflow-hidden
          rounded-xl bg-black
          ${
            aspectRatio === "16:9"
              ? "aspect-video lg:aspect-auto lg:h-full"
              : "max-h-[500px] max-w-[500px]"
          }
        `}
      >
        <img
          src={image}
          alt="Current video frame"
          style={{ filter }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Vignette */}

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            boxShadow: `inset 0 0 100px rgba(0,0,0,${
              Math.max(0, adjustments.vignette) / 100
            })`,
          }}
        />

        {/* Text Overlay */}

        {overlayText && (
          <span
            className="
              absolute bottom-14 left-1/2
              -translate-x-1/2 whitespace-nowrap
              rounded-md bg-[#a855f7]/70
              px-3 py-1 text-xs font-semibold
            "
          >
            {overlayText}
          </span>
        )}

        {/* Progress Bar */}

        <div
          className="
            absolute bottom-0 left-0
            h-[6px] w-full bg-[#2a2a45]
          "
        >
          <div
            style={{ width: `${progress}%` }}
            className="
              h-full bg-gradient-to-r
              from-[#a855f7] to-[#ec4899]
            "
          />

          <input
            aria-label="Seek video"
            type="range"
            min={0}
            max={duration}
            step={0.1}
            value={currentTime}
            onChange={(e) => onSeek(Number(e.target.value))}
            className="
              absolute -top-2 left-0
              h-5 w-full cursor-pointer opacity-0
            "
          />

          <span
            style={{ left: `${progress}%` }}
            className="
              pointer-events-none absolute
              top-1/2 size-[14px]
              -translate-x-1/2 -translate-y-1/2
              rounded-full border-2
              border-[#101015] bg-white
            "
          />
        </div>
      </div>
    </div>
  );
}
