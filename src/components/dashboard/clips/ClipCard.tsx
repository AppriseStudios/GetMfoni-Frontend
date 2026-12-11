
"use client";

import Image from "next/image";
import { Play } from "lucide-react";

import ClipsIcon from "./ClipsIcon";
import type { Clip } from "./clips.types";

interface ClipCardProps {
  clip: Clip;
  onSelect: (clip: Clip) => void;
  hasPremiumAccess?: boolean;
}

export default function ClipCard({
  clip,
  onSelect,
  hasPremiumAccess = false,
}: ClipCardProps) {
  const isLocked =
    clip.isPremium && !hasPremiumAccess;

  return (
    <button
      type="button"
      onClick={() => onSelect(clip)}
      aria-label={
        isLocked
          ? `${clip.title}, premium clip`
          : `Preview ${clip.title}`
      }
      className={`
        group relative isolate flex w-full
        min-w-0 cursor-pointer flex-col
        overflow-hidden rounded-[14px]
        border-2 border-[#2a2a45]
        bg-[#1e1e32] p-[2px] text-left
        transition-all duration-200
        focus-visible:outline-2
        focus-visible:outline-[#a855f7]
        ${
          isLocked
            ? "hover:border-[#65458c]"
            : "hover:border-[#783bdb]"
        }
      `}
    >
      {/* Thumbnail */}

      <div
        className="
          relative aspect-video w-full
          overflow-hidden rounded-t-[10px]
        "
      >
        <Image
          src={clip.image}
          alt={clip.title}
          fill
          sizes="
            (max-width: 639px) 50vw,
            (max-width: 1023px) 33vw,
            (max-width: 1279px) 25vw,
            200px
          "
          className="
            object-cover transition-transform
            duration-300
            group-hover:scale-105
          "
        />

        {/* Video Duration */}

        <span
          className="
            absolute bottom-2 right-2 z-10
            rounded-[6px] bg-black/70
            px-2 py-1 text-[12px]
            font-semibold leading-4 text-white
          "
        >
          {clip.duration}
        </span>

        {/* Play Overlay */}

        {!isLocked && (
          <div
            className="
              absolute inset-0 flex
              items-center justify-center
              bg-black/25 opacity-0
              transition-opacity duration-200
              group-hover:opacity-100
              group-focus-visible:opacity-100
            "
          >
            <span
              className="
                flex size-10 items-center
                justify-center rounded-full
                bg-white/20 backdrop-blur-sm
              "
            >
              <Play
                size={20}
                className="ml-0.5 fill-white text-white"
              />
            </span>
          </div>
        )}
      </div>

      {/* Clip Title */}

      <div className="w-full p-3">
        <h3
          className="
            truncate text-[14px]
            font-semibold leading-5
            text-white
          "
        >
          {clip.title}
        </h3>
      </div>

      {/* Premium Overlay */}

      {isLocked && (
        <div
          className="
            absolute inset-0 z-20
            bg-[#12121f]/45
            transition-colors
            group-hover:bg-[#12121f]/30
          "
        >
          <div
            className="
              relative flex aspect-video
              w-full items-center justify-center
            "
          >
            <ClipsIcon
              name="lock.svg"
              size={24}
            />
          </div>
        </div>
      )}
    </button>
  );
}
