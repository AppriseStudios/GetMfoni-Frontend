
"use client";

import Image from "next/image";

import { CLIP_ICON_PATH } from "./clips.data";
import type { VideoClip } from "./clips.types";

interface ClipCardProps {
  clip: VideoClip;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onLockedClick: (clip: VideoClip) => void;
}

export default function ClipCard({
  clip,
  isSelected,
  onSelect,
  onLockedClick,
}: ClipCardProps) {
  const handleClick = () => {
    if (clip.isPremium) {
      onLockedClick(clip);
      return;
    }

    onSelect(clip.id);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSelected}
      aria-label={
        clip.isPremium
          ? `${clip.name}, premium clip`
          : `${clip.name}, ${clip.duration}`
      }
      className={`
        group relative flex h-full w-full
        min-w-0 cursor-pointer flex-col
        overflow-hidden rounded-[14px]
        border-2 bg-[#1e1e32]
        text-left outline-none
        transition-all duration-200
        focus-visible:ring-2
        focus-visible:ring-[#a855f7]
        ${
          isSelected
            ? "border-[#a855f7]"
            : "border-[#2a2a45] hover:border-[#783bdb]"
        }
        ${clip.isPremium ? "opacity-70" : ""}
      `}
    >
      {/* Thumbnail */}

      <div
        className="
          relative aspect-video
          w-full overflow-hidden
        "
      >
        <Image
          src={clip.image}
          alt={clip.name}
          fill
          sizes="
            (max-width: 639px) 50vw,
            (max-width: 1023px) 33vw,
            (max-width: 1279px) 25vw,
            183px
          "
          className="
            object-cover object-center
            transition-transform duration-300
            group-hover:scale-105
          "
        />

        {/* Selected Overlay */}

        {isSelected && !clip.isPremium && (
          <div
            className="
              absolute inset-0
              flex items-center justify-center
              bg-[#a855f7]/20
            "
          >
            <div
              className="
                flex size-10 items-center
                justify-center rounded-full
                bg-[linear-gradient(135deg,#a855f7,#ec4899)]
              "
            >
              <img
                src={`${CLIP_ICON_PATH}/clip-check.svg`}
                alt=""
                className="block"
              />
            </div>
          </div>
        )}

        {/* Premium Overlay */}

        {clip.isPremium && (
          <div
            className="
              absolute inset-0
              flex items-center justify-center
              bg-black/50
            "
          >
            <img
              src={`${CLIP_ICON_PATH}/clip-lock.svg`}
              alt=""
              className="block"
            />
          </div>
        )}

        {/* Clip Duration */}

        <span
          className="
            absolute bottom-2 right-2
            rounded-[6px] bg-black/70
            px-2 py-1
            text-xs font-semibold
            leading-4 text-white
          "
        >
          {clip.duration}
        </span>
      </div>

      {/* Clip Name */}

      <div className="w-full p-3">
        <h3
          className={`
            truncate text-sm font-semibold
            leading-5
            ${
              clip.isPremium
                ? "text-[#a7a5b2]"
                : "text-white"
            }
          `}
        >
          {clip.name}
        </h3>
      </div>
    </button>
  );
}
