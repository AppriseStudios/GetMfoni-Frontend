
"use client";

import Link from "next/link";
import { Music2 } from "lucide-react";

import MusicCard from "./MusicCard";
import { gradientButton } from "./music.data";
import type { MusicTrack } from "./music.types";

interface MusicListProps {
  tracks: MusicTrack[];
  /** Nothing uploaded, as opposed to nothing matching the filters. */
  isEmpty: boolean;
  favorites: string[];
  onPreview: (track: MusicTrack) => void;
  onFavorite: (id: string) => void;
  onUseTrack: (track: MusicTrack) => void;
  onReset: () => void;
}

export default function MusicList({
  tracks,
  isEmpty,
  favorites,
  onPreview,
  onFavorite,
  onUseTrack,
  onReset,
}: MusicListProps) {
  if (tracks.length === 0) {
    return (
      <div
        className="
          flex min-h-[320px] w-full
          flex-col items-center justify-center
          gap-4 rounded-[16px] border
          border-dashed border-[#2a2a45]
          px-6 py-12 text-center
        "
      >
        <div
          className="
            flex size-16 items-center
            justify-center rounded-2xl
            bg-[#1e1e32]
          "
        >
          <Music2
            size={28}
            className="text-[#a855f7]"
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">
            {isEmpty ? "No music yet" : "No audio tracks found"}
          </h3>

          <p className="mt-2 text-sm text-[#a7a5b2]">
            {isEmpty
              ? "Upload a song to get started."
              : "Try changing your search or filters."}
          </p>
        </div>

        {isEmpty ? (
          <Link href="/dashboard/uploads" className={gradientButton}>
            Go to Uploads
          </Link>
        ) : (
          <button
            type="button"
            onClick={onReset}
            className="cursor-pointer rounded-full border border-[#783bdb] px-5 py-2.5 text-sm text-[#c084fc] transition-colors hover:bg-[#783bdb]/15"
          >
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <section
      aria-label="Your tracks"
      className="flex w-full flex-col gap-3"
    >
      {tracks.map((track) => (
        <MusicCard
          key={track.id}
          track={track}
          isFavorite={
            favorites.includes(track.id)
          }
          onPreview={onPreview}
          onFavorite={onFavorite}
          onUseTrack={onUseTrack}
        />
      ))}
    </section>
  );
}
