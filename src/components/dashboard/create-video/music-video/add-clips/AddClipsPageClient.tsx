
"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import {
  AlertCircle,
  Lock,
  X,
} from "lucide-react";

import AddClipsHeader from "@/components/dashboard/create-video/music-video/add-clips/AddClipsHeader";

import ClipToolbar from "@/components/dashboard/create-video/music-video/add-clips/ClipToolbar";

import ClipSection from "@/components/dashboard/create-video/music-video/add-clips/ClipSection";

import MyUploads from "@/components/dashboard/create-video/music-video/add-clips/MyUploads";

import AddClipsFooter from "@/components/dashboard/create-video/music-video/add-clips/AddClipsFooter";

import {
  videoClips,
  clipGroups,
  defaultSelectedClips,
  durationToSeconds,
  CLIPS_STORAGE_KEY,
  DRAFT_STORAGE_KEY,
  STYLE_STORAGE_KEY,
  MUSIC_VIDEO_ROUTE,
} from "@/components/dashboard/create-video/music-video/add-clips/clips.data";

import type {
  ClipTab,
  ClipFilter,
  ClipSort,
  VideoClip,
  UploadedClip,
  SelectedClip,
} from "@/components/dashboard/create-video/music-video/add-clips/clips.types";

// ========================================
// VIDEO METADATA HELPER
// ========================================

function getVideoDuration(
  url: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");

    const cleanup = () => {
      clearTimeout(timeout);
      video.removeAttribute("src");
      video.load();
    };

    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error("Video metadata timed out."));
    }, 10000);

    video.preload = "metadata";

    video.onloadedmetadata = () => {
      if (!Number.isFinite(video.duration)) {
        cleanup();
        reject(new Error("Invalid video duration."));
        return;
      }

      const totalSeconds = Math.floor(
        video.duration
      );

      const minutes = Math.floor(
        totalSeconds / 60
      );

      const seconds = totalSeconds % 60;

      const duration =
        `${minutes}:${String(seconds).padStart(2, "0")}`;

      cleanup();
      resolve(duration);
    };

    video.onerror = () => {
      cleanup();
      reject(new Error("Unable to read video."));
    };

    video.src = url;
  });
}

export default function AddClipsPage() {
  const router = useRouter();

  // ========================================
  // STATES
  // ========================================

  const [activeTab, setActiveTab] =
    useState<ClipTab>("stock");

  const [filter, setFilter] =
    useState<ClipFilter>("all");

  const [sort, setSort] =
    useState<ClipSort>("default");

  const [selectedStyle, setSelectedStyle] =
    useState("Cinematic");

  const [selectedClips, setSelectedClips] =
    useState<string[]>(defaultSelectedClips);

  const [uploads, setUploads] =
    useState<UploadedClip[]>([]);

  const [lockedClip, setLockedClip] =
    useState<VideoClip | null>(null);

  const [error, setError] = useState("");

  const [isReady, setIsReady] = useState(false);

  const uploadUrls = useRef(new Set<string>());

  // ========================================
  // RESTORE PREVIOUS STEP DATA
  // ========================================

  useEffect(() => {
    try {
      let validIds = [...defaultSelectedClips];

      const storedStyle = localStorage.getItem(
        STYLE_STORAGE_KEY
      );

      if (storedStyle) {
        const parsed = JSON.parse(storedStyle);

        if (typeof parsed.name === "string") {
          setSelectedStyle(parsed.name);
        }
      }

      const storedClips = localStorage.getItem(
        CLIPS_STORAGE_KEY
      );

      if (storedClips) {
        const parsed = JSON.parse(storedClips);

        if (Array.isArray(parsed)) {
          validIds = parsed.filter(
            (id: string) =>
              videoClips.some(
                (clip) =>
                  clip.id === id &&
                  !clip.isPremium
              )
          );

        }
      }

      const selectedClipId = new URLSearchParams(
        window.location.search,
      ).get("clipId");
      const selectedClip = videoClips.find(
        (clip) => clip.id === selectedClipId && !clip.isPremium,
      );

      if (selectedClip && !validIds.includes(selectedClip.id)) {
        validIds = [...validIds, selectedClip.id];
      }

      setSelectedClips(validIds);
    } catch {
      setError("Unable to restore your video draft.");
    } finally {
      setIsReady(true);
    }
  }, []);

  // ========================================
  // CLEAN UP LOCAL VIDEO URLS
  // ========================================

  useEffect(() => {
    const urls = uploadUrls.current;

    return () => {
      urls.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      urls.clear();
    };
  }, []);

  // ========================================
  // PERSIST STOCK CLIP SELECTION
  // ========================================

  useEffect(() => {
    if (!isReady) return;

    try {
      const stockIds = selectedClips.filter(
        (id) =>
          videoClips.some(
            (clip) => clip.id === id
          )
      );

      localStorage.setItem(
        CLIPS_STORAGE_KEY,
        JSON.stringify(stockIds)
      );
    } catch {
      setError("Unable to save selected clips.");
    }
  }, [selectedClips, isReady]);

  // ========================================
  // SELECT OR DESELECT CLIP
  // ========================================

  const handleSelectClip = (id: string) => {
    setError("");

    setSelectedClips((previous) =>
      previous.includes(id)
        ? previous.filter(
            (clipId) => clipId !== id
          )
        : [...previous, id]
    );
  };

  // ========================================
  // FILTER AND SORT CLIPS
  // ========================================

  const filteredClips = useMemo(() => {
    let result = [...videoClips];

    switch (filter) {
      case "available":
        result = result.filter(
          (clip) => !clip.isPremium
        );
        break;

      case "selected":
        result = result.filter(
          (clip) => selectedClips.includes(clip.id)
        );
        break;

      case "premium":
        result = result.filter(
          (clip) => clip.isPremium
        );
        break;
    }

    switch (sort) {
      case "name-asc":
        result.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      case "name-desc":
        result.sort((a, b) =>
          b.name.localeCompare(a.name)
        );
        break;

      case "duration-asc":
        result.sort(
          (a, b) =>
            durationToSeconds(a.duration) -
            durationToSeconds(b.duration)
        );
        break;

      case "duration-desc":
        result.sort(
          (a, b) =>
            durationToSeconds(b.duration) -
            durationToSeconds(a.duration)
        );
        break;
    }

    return result;
  }, [filter, sort, selectedClips]);

  // ========================================
  // HANDLE LOCAL VIDEO UPLOADS
  // ========================================

  const handleUpload = async (files: File[]) => {
    setError("");

    const allowedTypes = [
      "video/mp4",
      "video/quicktime",
      "video/webm",
    ];

    const maxFileSize = 100 * 1024 * 1024;

    const newUploads: UploadedClip[] = [];

    for (const file of files) {
      if (!allowedTypes.includes(file.type)) {
        setError(
          `${file.name}: Unsupported video format.`
        );

        continue;
      }

      if (file.size > maxFileSize) {
        setError(
          `${file.name}: File exceeds 100 MB.`
        );

        continue;
      }

      const url = URL.createObjectURL(file);

      try {
        const duration = await getVideoDuration(url);

        uploadUrls.current.add(url);

        newUploads.push({
          id: crypto.randomUUID(),
          name: file.name,
          duration,
          url,
          file,
        });
      } catch {
        URL.revokeObjectURL(url);

        setError(
          `Unable to read ${file.name}.`
        );
      }
    }

    if (newUploads.length > 0) {
      setUploads((previous) => [
        ...previous,
        ...newUploads,
      ]);

      setSelectedClips((previous) => [
        ...previous,
        ...newUploads.map((clip) => clip.id),
      ]);
    }
  };

  // ========================================
  // REMOVE UPLOADED CLIP
  // ========================================

  const handleRemoveUpload = (id: string) => {
    const clip = uploads.find(
      (item) => item.id === id
    );

    if (clip) {
      URL.revokeObjectURL(clip.url);
      uploadUrls.current.delete(clip.url);
    }

    setUploads((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setSelectedClips((previous) =>
      previous.filter((clipId) => clipId !== id)
    );
  };

  // ========================================
  // SAVE DRAFT
  // ========================================

  const saveDraft = (step: number): boolean => {
    try {
      const selectedStock: SelectedClip[] =
        selectedClips.flatMap((id) => {
          const clip = videoClips.find(
            (item) =>
              item.id === id &&
              !item.isPremium
          );

          if (!clip) return [];

          return [
            {
              id: clip.id,
              name: clip.name,
              duration: clip.duration,
              image: clip.image,
              source: "stock" as const,
            },
          ];
        });

      const storedDraft = localStorage.getItem(
        DRAFT_STORAGE_KEY
      );

      const existingDraft = storedDraft
        ? JSON.parse(storedDraft)
        : {};

      const updatedDraft = {
        ...existingDraft,
        type: "music-video",
        step,
        clips: selectedStock,
        updatedAt: new Date().toISOString(),
      };

      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify(updatedDraft)
      );

      return true;
    } catch {
      setError("Unable to save your video draft.");

      return false;
    }
  };

  // ========================================
  // CHECK TEMPORARY UPLOADS
  // ========================================

  const hasSelectedUploads = uploads.some(
    (clip) => selectedClips.includes(clip.id)
  );

  // ========================================
  // BACK TO STEP 2
  // ========================================

  const handleBack = () => {
    if (
      uploads.length > 0 &&
      !window.confirm(
        "Local uploads will be lost when leaving this page. Continue?"
      )
    ) {
      return;
    }

    if (!saveDraft(2)) return;

    router.push(
      `${MUSIC_VIDEO_ROUTE}/choose-style`
    );
  };

  // ========================================
  // CONTINUE TO STEP 4
  // ========================================

  const handleContinue = () => {
    setError("");

    if (selectedClips.length === 0) {
      setError(
        "Please select at least one video clip."
      );

      return;
    }

    if (hasSelectedUploads) {
      setError(
        "Uploaded clips require permanent file storage before continuing. Deselect them or connect your upload API."
      );

      return;
    }

    if (!saveDraft(4)) return;

    router.push(
      `${MUSIC_VIDEO_ROUTE}/edit-review`
    );
  };

  return (
    <main
      className="
        flex min-h-[calc(100dvh-71px)]
        w-full min-w-0 flex-col gap-6
        bg-[#12121f]
        px-4 py-6 text-white
        sm:px-6 xl:px-8
      "
    >
      {/* Header */}

      <AddClipsHeader
        selectedStyle={selectedStyle}
      />

      {/* Main Content */}

      <div
        className="
          flex w-full min-w-0
          flex-1 flex-col gap-4
        "
      >
        {/* Toolbar */}

        <ClipToolbar
          activeTab={activeTab}
          filter={filter}
          sort={sort}
          onTabChange={setActiveTab}
          onFilterChange={setFilter}
          onSortChange={setSort}
        />

        {/* Stock Footage */}

        {activeTab === "stock" && (
          <div className="flex flex-col gap-4">
            {clipGroups.map((group) => {
              const clips = filteredClips.filter(
                (clip) =>
                  clip.category === group.id
              );

              const title =
                group.id === "cinematic" &&
                selectedStyle !== "Cinematic"
                  ? "Cinematic"
                  : group.title;

              return (
                <ClipSection
                  key={group.id}
                  title={title}
                  clips={clips}
                  selectedClips={selectedClips}
                  onSelect={handleSelectClip}
                  onLockedClick={setLockedClip}
                />
              );
            })}

            {filteredClips.length === 0 && (
              <div
                className="
                  rounded-xl border
                  border-[#2a2a45]
                  bg-[#1e1e32]
                  p-10 text-center
                "
              >
                <p className="text-sm text-[#a7a5b2]">
                  No clips match your selected filter.
                </p>

                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  className="
                    mt-3 text-sm font-medium
                    text-[#c084fc]
                    hover:underline
                  "
                >
                  Clear Filter
                </button>
              </div>
            )}
          </div>
        )}

        {/* My Uploads */}

        {activeTab === "uploads" && (
          <MyUploads
            uploads={uploads}
            selectedClips={selectedClips}
            onUpload={handleUpload}
            onSelect={handleSelectClip}
            onRemove={handleRemoveUpload}
          />
        )}

        {/* Error Message */}

        {error && (
          <div
            role="alert"
            className="
              flex items-start gap-2
              rounded-xl border
              border-red-500/20
              bg-red-500/10
              p-3 text-sm text-red-400
            "
          >
            <AlertCircle
              size={18}
              className="mt-0.5 shrink-0"
            />

            <p className="flex-1">{error}</p>

            <button
              type="button"
              aria-label="Dismiss error"
              onClick={() => setError("")}
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Footer */}

      <AddClipsFooter
        onBack={handleBack}
        onContinue={handleContinue}
        disabled={
          !isReady || selectedClips.length === 0
        }
      />

      {/* Premium Clip Modal */}

      {lockedClip && (
        <div
          className="
            fixed inset-0 z-50
            flex items-center justify-center
            bg-black/70 p-4
            backdrop-blur-sm
          "
          onClick={() => setLockedClip(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="premium-title"
            onClick={(event) =>
              event.stopPropagation()
            }
            className="
              relative w-full max-w-sm
              rounded-2xl border
              border-[#2a2a45]
              bg-[#1e1e32] p-6
              text-center shadow-2xl
            "
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setLockedClip(null)}
              className="
                absolute right-4 top-4
                text-[#a7a5b2]
                hover:text-white
              "
            >
              <X size={20} />
            </button>

            <div
              className="
                mx-auto mb-4 flex size-14
                items-center justify-center
                rounded-full
                bg-[linear-gradient(135deg,#a855f7,#ec4899)]
              "
            >
              <Lock size={24} />
            </div>

            <h2
              id="premium-title"
              className="text-xl font-bold text-white"
            >
              Premium Clip
            </h2>

            <p
              className="
                mt-3 text-sm leading-6
                text-[#a7a5b2]
              "
            >
              {lockedClip.name} is a premium clip.
              Upgrade your plan to access premium
              footage.
            </p>

            <button
              type="button"
              onClick={() => {
                setLockedClip(null);
              }}
              className="
                mt-6 w-full rounded-full
                bg-[linear-gradient(90deg,#a855f7,#ec4899)]
                px-6 py-3
                text-sm font-semibold text-white
              "
            >
              Got It
            </button>

            <button
              type="button"
              onClick={() => setLockedClip(null)}
              className="
                mt-3 text-sm text-[#a7a5b2]
                hover:text-white
              "
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
