"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import MusicHeader from "@/components/dashboard/music/MusicHeader";
import MusicList from "@/components/dashboard/music/MusicList";
import MusicPreview from "@/components/dashboard/music/MusicPreview";
import { PLACEHOLDER_IMAGE } from "@/components/dashboard/projects/projects.data";
import { ErrorBox, LoadingBox, Toast } from "@/components/ui/Feedback";
import { useApi } from "@/hooks/useApi";
import { api, mediaUrl } from "@/lib/api";
import { daysSince, formatAge, formatBytes } from "@/lib/format";
import type { Track } from "@/types";
import type { MusicFilter, MusicSort, MusicTrack } from "@/components/dashboard/music/music.types";

const FAVORITES_KEY = "getmfoni-music-favorites";
const RECENT_DAYS = 7;

// Only rendered after sign-in, so always in the browser.
function readFavorites(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function toMusicTrack(track: Track): MusicTrack {
  return {
    id: track.id,
    name: track.name,
    type: "Audio",
    size: formatBytes(track.audio_size),
    sizeBytes: track.audio_size ?? 0,
    date: formatAge(track.created_at),
    createdAt: track.created_at,
    image: track.artwork_url ? mediaUrl(track.artwork_url) : PLACEHOLDER_IMAGE,
    audioUrl: mediaUrl(track.audio_url),
  };
}

const comparers: Record<MusicSort, ((a: MusicTrack, b: MusicTrack) => number) | null> = {
  Default: null,
  Newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  Oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
  NameAZ: (a, b) => a.name.localeCompare(b.name),
  NameZA: (a, b) => b.name.localeCompare(a.name),
  SizeAscending: (a, b) => a.sizeBytes - b.sizeBytes,
  SizeDescending: (a, b) => b.sizeBytes - a.sizeBytes,
};

export default function MusicPage() {
  const router = useRouter();
  const { data, error, reload } = useApi("tracks", api.tracks);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<MusicFilter>("All");
  const [sort, setSort] = useState<MusicSort>("Default");
  const [favorites, setFavorites] = useState(readFavorites);
  const [previewTrack, setPreviewTrack] = useState<MusicTrack | null>(null);
  const [toast, setToast] = useState("");
  const dismiss = useCallback(() => setToast(""), []);

  const tracks = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = (data ?? []).map(toMusicTrack).filter((track) => {
      if (!track.name.toLowerCase().includes(query)) return false;
      if (filter === "Recent") return daysSince(track.createdAt) < RECENT_DAYS;
      if (filter === "Favorites") return favorites.includes(track.id);
      return true;
    });
    const compare = comparers[sort];
    return compare ? result.sort(compare) : result;
  }, [data, search, filter, sort, favorites]);

  const handleFavorite = (id: string) => {
    const isFavorite = favorites.includes(id);
    const next = isFavorite ? favorites.filter((item) => item !== id) : [...favorites, id];
    setFavorites(next);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    } catch {
      // Favorites stay available until the page is closed.
    }
    setToast(isFavorite ? "Removed from favorites." : "Added to favorites.");
  };

  const handleUseTrack = (track: MusicTrack) =>
    router.push(`/dashboard/create-video?audioId=${encodeURIComponent(track.id)}`);

  return (
    <main className="flex min-h-[calc(100dvh-76px)] w-full min-w-0 flex-col gap-6 bg-[#12121f] px-4 py-7 text-white sm:px-6 xl:px-8">
      <MusicHeader
        search={search}
        filter={filter}
        sort={sort}
        onSearchChange={setSearch}
        onFilterChange={setFilter}
        onSortChange={setSort}
      />

      {data ? (
        <MusicList
          tracks={tracks}
          isEmpty={data.length === 0}
          favorites={favorites}
          onPreview={setPreviewTrack}
          onFavorite={handleFavorite}
          onUseTrack={handleUseTrack}
          onReset={() => {
            setSearch("");
            setFilter("All");
            setSort("Default");
          }}
        />
      ) : error ? (
        <ErrorBox error={error} onRetry={reload} />
      ) : (
        <LoadingBox label="Loading your music..." />
      )}

      {previewTrack && (
        <MusicPreview
          track={previewTrack}
          isFavorite={favorites.includes(previewTrack.id)}
          onClose={() => setPreviewTrack(null)}
          onFavorite={handleFavorite}
          onUseTrack={handleUseTrack}
        />
      )}

      <Toast message={toast} onDismiss={dismiss} />
    </main>
  );
}
