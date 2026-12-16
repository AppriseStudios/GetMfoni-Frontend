"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";

import type { Style } from "@/types";
import { ICON_PATH } from "../music-video.data";

/**
 * Plays on hover and while selected. The trailer is made from the user's own
 * song, so it is heard once the card is selected; until it is ready the style's
 * generic clip is shown.
 */
export default function VideoStyleCard({
  style,
  trailerUrl,
  trailerPending,
  isSelected,
  onSelect,
}: {
  style: Style;
  trailerUrl: string | null;
  trailerPending: boolean;
  isSelected: boolean;
  onSelect: (id: number) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const source = trailerUrl ?? style.preview;
  const playing = hovered || isSelected;
  const audible = isSelected && trailerUrl !== null;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !audible;
    if (!playing) {
      video.pause();
      return;
    }
    video.play().catch(() => {
      // Sound can be blocked until the user interacts with the page.
      video.muted = true;
      video.play().catch(() => {});
    });
  }, [playing, audible, source]);

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={() => onSelect(style.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative flex h-full w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-[12px] border-2 bg-[#1e1e32] text-center outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#a855f7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12121f] ${
        isSelected ? "border-[#a855f7]" : "border-[#2a2a45] hover:border-[#783bdb]"
      }`}
    >
      <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-black">
        {source && (
          <video
            ref={videoRef}
            src={source}
            muted
            loop
            playsInline
            preload="metadata"
            className="size-full object-cover"
          />
        )}
        {isSelected && (
          <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,#a855f7,#ec4899)] shadow-lg">
            <img src={`${ICON_PATH}/style-check.svg`} alt="" className="block size-4 object-contain" />
          </span>
        )}
      </div>

      <div className="flex w-full flex-1 flex-col items-center gap-1 px-3 py-4 sm:px-4">
        <h3 className="text-sm font-semibold leading-5 text-white">{style.title}</h3>
        <p className="flex items-center gap-1.5 text-[12px] leading-4 text-[#a7a5b2]">
          {trailerUrl ? (
            "Trailer with your song"
          ) : trailerPending ? (
            <>
              <Loader2 size={12} className="animate-spin" />
              Making your trailer
            </>
          ) : (
            "Style sample"
          )}
        </p>
      </div>
    </button>
  );
}
