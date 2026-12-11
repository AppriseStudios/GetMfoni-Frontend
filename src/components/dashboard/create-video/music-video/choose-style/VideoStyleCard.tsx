
"use client";

import Image from "next/image";

import { ICON_PATH } from "../music-video.data";

import type {
  VideoStyle,
  VideoStyleId,
} from "./video-style.types";

interface VideoStyleCardProps {
  style: VideoStyle;
  isSelected: boolean;
  onSelect: (id: VideoStyleId) => void;
}

export default function VideoStyleCard({
  style,
  isSelected,
  onSelect,
}: VideoStyleCardProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={() => onSelect(style.id)}
      className={`
        group relative flex h-full w-full
        min-w-0 cursor-pointer flex-col
        overflow-hidden rounded-[12px]
        border-2 bg-[#1e1e32]
        text-center outline-none
        transition-all duration-200
        focus-visible:ring-2
        focus-visible:ring-[#a855f7]
        focus-visible:ring-offset-2
        focus-visible:ring-offset-[#12121f]
        ${
          isSelected
            ? "border-[#a855f7]"
            : `
              border-[#2a2a45]
              hover:border-[#783bdb]
            `
        }
      `}
    >
      {/* Style Thumbnail */}

      <div
        className="
          relative aspect-[4/3]
          w-full shrink-0 overflow-hidden
        "
      >
        <Image
          src={style.image}
          alt={`${style.name} video style`}
          fill
          sizes="
            (max-width: 639px) 50vw,
            (max-width: 1023px) 33vw,
            220px
          "
          className="
            object-cover object-center
            transition-transform duration-300
            group-hover:scale-105
          "
        />

        {/* Selected Overlay */}

        {isSelected && (
          <div
            className="
              absolute inset-0
              flex items-center justify-center
              bg-[#a855f7]/25
            "
          >
            <div
              className="
                flex size-12 items-center
                justify-center rounded-full
                bg-[linear-gradient(135deg,#a855f7,#ec4899)]
                shadow-lg
              "
            >
              <img
                src={`${ICON_PATH}/style-check.svg`}
                alt=""
                className="block"
              />
            </div>
          </div>
        )}
      </div>

      {/* Style Information */}

      <div
        className="
          flex w-full flex-1 flex-col
          items-center gap-1
          px-3 py-4
          sm:px-4
        "
      >
        <h3
          className="
            text-sm font-semibold
            leading-5 text-white
          "
        >
          {style.name}
        </h3>

        <p
          className="
            text-[12px] font-normal
            leading-4 text-[#a7a5b2]
          "
        >
          {style.description}
        </p>
      </div>
    </button>
  );
}
