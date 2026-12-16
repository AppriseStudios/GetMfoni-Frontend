
"use client";

import Image from "next/image";
import { Heart, Play } from "lucide-react";

import MusicIcon from "./MusicIcon";
import MusicActions from "./MusicActions";

import type { MusicTrack } from "./music.types";

interface MusicCardProps {
  track: MusicTrack;
  isFavorite: boolean;
  onPreview: (track: MusicTrack) => void;
  onFavorite: (id: string) => void;
  onUseTrack: (track: MusicTrack) => void;
}

export default function MusicCard({
  track,
  isFavorite,
  onPreview,
  onFavorite,
  onUseTrack,
}: MusicCardProps) {
  return (
    <article
      className="
        flex w-full min-w-0 items-center
        gap-3 rounded-[14px] border
        border-[#2a2a45] bg-[#1e1e32]
        p-3 transition-colors duration-200
        hover:border-[#484060]
        sm:gap-4 sm:p-4
      "
    >
      {/* Audio Thumbnail */}

      <button
        type="button"
        aria-label={`Preview ${track.name}`}
        onClick={() => onPreview(track)}
        className="
          group relative size-[52px]
          shrink-0 cursor-pointer
          overflow-hidden rounded-[14px]
          bg-[#252538] sm:size-16
        "
      >
        <Image
          src={track.image}
          alt={track.name}
          fill
          unoptimized={!track.image.startsWith("/")}
          sizes="64px"
          className="object-cover"
        />

        {/* Play Overlay */}

        <span
          className="
            absolute inset-0 flex
            items-center justify-center
            bg-black/40 opacity-0
            transition-opacity duration-200
            group-hover:opacity-100
            group-focus-visible:opacity-100
          "
        >
          <Play
            size={24}
            className="fill-white text-white"
          />
        </span>
      </button>

      {/* Track Details */}

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPreview(track)}
            className="
              min-w-0 cursor-pointer truncate
              text-left text-[14px]
              font-medium leading-5 text-white
              transition-colors
              hover:text-[#c084fc]
            "
          >
            {track.name}
          </button>

          {isFavorite && (
            <Heart
              size={12}
              aria-label="Favorite"
              className="
                shrink-0 fill-[#ec4899]
                text-[#ec4899]
              "
            />
          )}
        </div>

        {/* Audio Metadata */}

        <div
          className="
            flex flex-wrap items-center
            gap-x-2 gap-y-1
            text-[11px] leading-4
            text-[#a7a5b2]
            sm:text-[12px]
          "
        >
          <span className="flex items-center gap-1.5">
            <MusicIcon
              name="file.svg"
              size={12}
            />

            {track.type}
          </span>

          <span aria-hidden="true">•</span>

          <span>{track.size}</span>

          <span aria-hidden="true">•</span>

          <span>{track.date}</span>
        </div>
      </div>

      {/* Three Dot Menu */}

      <MusicActions
        track={track}
        isFavorite={isFavorite}
        onPreview={onPreview}
        onFavorite={onFavorite}
        onUseTrack={onUseTrack}
      />
    </article>
  );
}
