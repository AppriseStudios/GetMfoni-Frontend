
"use client";

import {
  useCallback,
  useMemo,
  useState,
} from "react";

import { useRouter } from "next/navigation";
import { Film } from "lucide-react";

import ClipsHeader from "@/components/dashboard/clips/ClipsHeader";
import ClipsSection from "@/components/dashboard/clips/ClipsSection";
import ClipPreview from "@/components/dashboard/clips/ClipPreview";
import UpgradeModal from "@/components/dashboard/clips/UpgradeModal";

import {
  clipGroups,
  durationToSeconds,
} from "@/components/dashboard/clips/clips.data";

import type {
  Clip,
  ClipFilter,
  ClipSort,
} from "@/components/dashboard/clips/clips.types";

export default function ClipsPage() {
  const router = useRouter();

  // =====================================
  // STATES
  // =====================================

  const [search, setSearch] = useState("");

  const [filter, setFilter] =
    useState<ClipFilter>("all");

  const [sort, setSort] =
    useState<ClipSort>("default");

  const [previewClip, setPreviewClip] =
    useState<Clip | null>(null);

  const [lockedClip, setLockedClip] =
    useState<Clip | null>(null);

  const [error, setError] = useState("");

  // Replace with authenticated user subscription.

  const hasPremiumAccess = false;

  // =====================================
  // SEARCH, FILTER AND SORT
  // =====================================

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase();

    return clipGroups
      .map((group) => {
        const clips = group.clips.filter((clip) => {
          const matchesSearch =
            clip.title.toLowerCase().includes(query) ||
            group.title.toLowerCase().includes(query);

          const matchesFilter =
            filter === "all" ||
            (
              filter === "free" &&
              !clip.isPremium
            ) ||
            (
              filter === "premium" &&
              clip.isPremium
            ) ||
            filter === clip.category;

          return matchesSearch && matchesFilter;
        });

        switch (sort) {
          case "name-asc":
            clips.sort((a, b) =>
              a.title.localeCompare(b.title)
            );
            break;

          case "name-desc":
            clips.sort((a, b) =>
              b.title.localeCompare(a.title)
            );
            break;

          case "duration-asc":
            clips.sort(
              (a, b) =>
                durationToSeconds(a.duration) -
                durationToSeconds(b.duration)
            );
            break;

          case "duration-desc":
            clips.sort(
              (a, b) =>
                durationToSeconds(b.duration) -
                durationToSeconds(a.duration)
            );
            break;

          default:
            break;
        }

        return {
          ...group,
          clips,
        };
      })
      .filter((group) => group.clips.length > 0);
  }, [search, filter, sort]);

  // =====================================
  // SELECT CLIP
  // =====================================

  const handleSelectClip = (clip: Clip) => {
    setError("");

    if (clip.isPremium && !hasPremiumAccess) {
      setLockedClip(clip);
      return;
    }

    setPreviewClip(clip);
  };

  // =====================================
  // CLOSE MODALS
  // =====================================

  const closePreview = useCallback(() => {
    setPreviewClip(null);
    setError("");
  }, []);

  const closeUpgrade = useCallback(() => {
    setLockedClip(null);
  }, []);

  // =====================================
  // USE CLIP IN VIDEO
  // =====================================

  const handleUseClip = (clip: Clip) => {
    if (!clip.videoUrl) return;

    if (clip.isPremium && !hasPremiumAccess) {
      return;
    }

    try {
      sessionStorage.setItem(
        "getmfoni-selected-clip",
        JSON.stringify(clip)
      );

      setPreviewClip(null);

      router.push(
        `/dashboard/create-video?clipId=${encodeURIComponent(
          clip.id
        )}`
      );
    } catch {
      setPreviewClip(null);
      setError("Unable to select this clip.");
    }
  };

  // =====================================
  // UPGRADE PLAN
  // =====================================

  const handleUpgrade = () => {
    setLockedClip(null);

    router.push("/#pricing");
  };

  // =====================================
  // RESET FILTERS
  // =====================================

  const handleReset = () => {
    setSearch("");
    setFilter("all");
    setSort("default");
  };

  return (
    <main
      className="
        flex min-h-[calc(100dvh-71px)]
        w-full min-w-0 flex-col
        gap-4 bg-[#12121f]
        px-4 py-7 text-white
        sm:px-6 xl:px-8
      "
    >
      {/* ==================================
          PAGE HEADER
      ================================== */}

      <ClipsHeader
        search={search}
        filter={filter}
        sort={sort}
        onSearchChange={setSearch}
        onFilterChange={setFilter}
        onSortChange={setSort}
      />

      {/* ==================================
          CLIP CATEGORIES
      ================================== */}

      {filteredGroups.length > 0 ? (
        filteredGroups.map((group) => (
          <ClipsSection
            key={group.id}
            group={group}
            onSelect={handleSelectClip}
            hasPremiumAccess={hasPremiumAccess}
          />
        ))
      ) : (
        <div
          className="
            flex min-h-[320px] w-full
            flex-col items-center
            justify-center gap-4
            rounded-[16px] border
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
            <Film
              size={28}
              className="text-[#a855f7]"
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold">
              No clips found
            </h3>

            <p
              className="
                mt-2 text-sm text-[#a7a5b2]
              "
            >
              Try changing your search or filters.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="
              cursor-pointer rounded-full
              border border-[#783bdb]
              px-5 py-2.5 text-sm
              text-[#c084fc]
              hover:bg-[#783bdb]/15
            "
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* ==================================
          CLIP PREVIEW MODAL
      ================================== */}

      {previewClip && (
        <ClipPreview
          clip={previewClip}
          onClose={closePreview}
          onUseClip={handleUseClip}
        />
      )}

      {/* ==================================
          PREMIUM UPGRADE MODAL
      ================================== */}

      {lockedClip && (
        <UpgradeModal
          clip={lockedClip}
          onClose={closeUpgrade}
          onUpgrade={handleUpgrade}
        />
      )}

      {/* Error Notification */}

      {error && (
        <div
          role="alert"
          className="
            fixed bottom-6 right-4 z-[120]
            flex items-center gap-3
            rounded-xl border border-[#2a2a45]
            bg-[#252538] px-4 py-3
            text-sm shadow-xl
          "
        >
          {error}

          <button
            type="button"
            aria-label="Dismiss error"
            onClick={() => setError("")}
            className="cursor-pointer text-lg"
          >
            ×
          </button>
        </div>
      )}
    </main>
  );
}
