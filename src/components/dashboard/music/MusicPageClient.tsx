
"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import MusicHeader from "@/components/dashboard/music/MusicHeader";
import MusicList from "@/components/dashboard/music/MusicList";
import MusicPreview from "@/components/dashboard/music/MusicPreview";

import {
  musicTracks,
} from "@/components/dashboard/music/music.data";

import type {
  MusicTrack,
  MusicFilter,
  MusicSort,
} from "@/components/dashboard/music/music.types";

export default function MusicPage() {
  const router = useRouter();

  // =====================================
  // STATES
  // =====================================

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState<MusicFilter>("All");

  const [sort, setSort] =
    useState<MusicSort>("Default");

  const [favorites, setFavorites] =
    useState<string[]>([]);

  const [favoritesLoaded, setFavoritesLoaded] =
    useState(false);

  const [previewTrack, setPreviewTrack] =
    useState<MusicTrack | null>(null);

  const [toast, setToast] =
    useState("");

  // =====================================
  // LOAD SAVED FAVORITES
  // =====================================

  useEffect(() => {
    try {
      const savedFavorites =
        localStorage.getItem(
          "getmfoni-music-favorites"
        );

      if (savedFavorites) {
        const parsed = JSON.parse(savedFavorites);

        if (Array.isArray(parsed)) {
          setFavorites(
            parsed.filter(
              (id): id is string =>
                typeof id === "string"
            )
          );
        }
      }
    } catch {
      // Continue with empty favorites.
    } finally {
      setFavoritesLoaded(true);
    }
  }, []);

  // =====================================
  // SAVE FAVORITES
  // =====================================

  useEffect(() => {
    if (!favoritesLoaded) return;

    try {
      localStorage.setItem(
        "getmfoni-music-favorites",
        JSON.stringify(favorites)
      );
    } catch {
      // Favorites remain available in memory.
    }
  }, [favorites, favoritesLoaded]);

  // =====================================
  // TOAST NOTIFICATION
  // =====================================

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast("");
    }, 3000);

    return () =>
      window.clearTimeout(timer);
  }, [toast]);

  // =====================================
  // SEARCH, FILTER AND SORT
  // =====================================

  const filteredTracks = useMemo(() => {
    const searchValue =
      search.trim().toLowerCase();

    const result = musicTracks.filter(
      (track) => {
        const matchesSearch =
          track.name
            .toLowerCase()
            .includes(searchValue);

        const matchesFilter =
          filter === "All" ||
          (
            filter === "Recent" &&
            track.daysAgo <= 3
          ) ||
          (
            filter === "Favorites" &&
            favorites.includes(track.id)
          );

        return matchesSearch && matchesFilter;
      }
    );

    switch (sort) {
      case "Newest":
        return result.sort(
          (a, b) => a.daysAgo - b.daysAgo
        );

      case "Oldest":
        return result.sort(
          (a, b) => b.daysAgo - a.daysAgo
        );

      case "NameAZ":
        return result.sort(
          (a, b) => a.name.localeCompare(b.name)
        );

      case "NameZA":
        return result.sort(
          (a, b) => b.name.localeCompare(a.name)
        );

      case "SizeAscending":
        return result.sort(
          (a, b) => a.sizeMB - b.sizeMB
        );

      case "SizeDescending":
        return result.sort(
          (a, b) => b.sizeMB - a.sizeMB
        );

      default:
        return result;
    }
  }, [search, filter, sort, favorites]);

  // =====================================
  // FAVORITES FUNCTIONALITY
  // =====================================

  const handleFavorite = (id: string) => {
    const isFavorite = favorites.includes(id);

    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter(
            (favoriteId) => favoriteId !== id
          )
        : [...previous, id]
    );

    setToast(
      isFavorite
        ? "Removed from favorites."
        : "Added to favorites."
    );
  };

  // =====================================
  // USE AUDIO IN VIDEO
  // =====================================

  const handleUseTrack = (track: MusicTrack) => {
    if (!track.audioUrl) {
      setToast(
        "This sample track does not have an audio source yet."
      );

      return;
    }

    try {
      sessionStorage.setItem(
        "getmfoni-selected-audio",
        JSON.stringify(track)
      );

      router.push(
        `/dashboard/create-video?audioId=${encodeURIComponent(
          track.id
        )}`
      );
    } catch {
      setToast("Unable to select audio.");
    }
  };

  // =====================================
  // RESET FILTERS
  // =====================================

  const handleReset = () => {
    setSearch("");
    setFilter("All");
    setSort("Default");
  };

  return (
    <main
      className="
        flex min-h-[calc(100dvh-76px)]
        w-full min-w-0 flex-col gap-6
        bg-[#12121f] px-4 py-7
        text-white sm:px-6 xl:px-8
      "
    >
      {/* ==================================
          PAGE HEADER
      ================================== */}

      <MusicHeader
        search={search}
        filter={filter}
        sort={sort}
        onSearchChange={setSearch}
        onFilterChange={setFilter}
        onSortChange={setSort}
      />

      {/* ==================================
          STOCK AUDIOS LIST
      ================================== */}

      <MusicList
        tracks={filteredTracks}
        favorites={favorites}
        onPreview={setPreviewTrack}
        onFavorite={handleFavorite}
        onUseTrack={handleUseTrack}
        onReset={handleReset}
      />

      {/* ==================================
          AUDIO PREVIEW MODAL
      ================================== */}

      {previewTrack && (
        <MusicPreview
          track={previewTrack}
          isFavorite={
            favorites.includes(previewTrack.id)
          }
          onClose={() => setPreviewTrack(null)}
          onFavorite={handleFavorite}
          onUseTrack={handleUseTrack}
        />
      )}

      {/* ==================================
          TOAST NOTIFICATION
      ================================== */}

      {toast && (
        <div
          role="status"
          className="
            fixed bottom-6 right-4 z-[120]
            flex max-w-[calc(100vw-32px)]
            items-center gap-3 rounded-xl
            border border-[#2a2a45]
            bg-[#252538] px-4 py-3
            shadow-2xl sm:right-6
          "
        >
          <span
            className="
              flex size-6 shrink-0
              items-center justify-center
              rounded-full bg-[#783bdb]/20
              text-sm text-[#c084fc]
            "
          >
            ♪
          </span>

          <p className="text-[13px]">
            {toast}
          </p>

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToast("")}
            className="
              ml-2 cursor-pointer text-lg
              text-[#a7a5b2] hover:text-white
            "
          >
            ×
          </button>
        </div>
      )}
    </main>
  );
}
