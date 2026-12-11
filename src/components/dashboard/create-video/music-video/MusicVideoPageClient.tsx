
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import {
  CheckCircle2,
  Music,
  X,
} from "lucide-react";

import MusicVideoHeader from "@/components/dashboard/create-video/music-video/MusicVideoHeader";
import MusicVideoPreview from "@/components/dashboard/create-video/music-video/MusicVideoPreview";
import AudioUpload from "@/components/dashboard/create-video/music-video/AudioUpload";
import AudioRequirements from "@/components/dashboard/create-video/music-video/AudioRequirements";
import AudioSourceOptions from "@/components/dashboard/create-video/music-video/AudioSourceOptions";
import MusicVideoTips from "@/components/dashboard/create-video/music-video/MusicVideoTips";
import MusicVideoFooter from "@/components/dashboard/create-video/music-video/MusicVideoFooter";

import {
  AUDIO_ACCEPT,
  MAX_FILE_SIZE,
  MAX_DURATION,
  SUPPORTED_FORMATS,
  gradientButton,
} from "@/components/dashboard/create-video/music-video/music-video.data";

import type {
  AudioTrack,
  MusicVideoDraft,
} from "@/components/dashboard/create-video/music-video/music-video.types";

const DRAFT_KEY = "getmfoni-music-video-draft";

export default function MusicVideoPage() {
  const router = useRouter();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);
  const selectedFileRef = useRef<File | null>(null);

  // ====================================
  // STATES
  // ====================================

  const [track, setTrack] = useState<AudioTrack | null>(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [notification, setNotification] = useState("");

  const [showLibrary, setShowLibrary] = useState(false);

  // ====================================
  // CLEANUP
  // ====================================

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  // ====================================
  // NOTIFICATION TIMEOUT
  // ====================================

  useEffect(() => {
    if (!notification) return;

    const timeout = window.setTimeout(() => {
      setNotification("");
    }, 4000);

    return () => window.clearTimeout(timeout);
  }, [notification]);

  // ====================================
  // FILE BROWSER
  // ====================================

  const openFileBrowser = () => {
    if (!loading) {
      fileInputRef.current?.click();
    }
  };

  // ====================================
  // GET AUDIO DURATION
  // ====================================

  const getAudioDuration = (
    url: string
  ): Promise<number> => {
    return new Promise((resolve, reject) => {
      const audio = new Audio();

      let timeout: ReturnType<typeof setTimeout>;

      const cleanup = () => {
        clearTimeout(timeout);
        audio.onloadedmetadata = null;
        audio.onerror = null;
        audio.removeAttribute("src");
        audio.load();
      };

      audio.preload = "metadata";

      audio.onloadedmetadata = () => {
        const duration = audio.duration;

        cleanup();

        if (!Number.isFinite(duration) || duration <= 0) {
          reject(new Error("Invalid audio duration."));
          return;
        }

        resolve(duration);
      };

      audio.onerror = () => {
        cleanup();

        reject(
          new Error(
            "Your browser could not read this audio format."
          )
        );
      };

      timeout = setTimeout(() => {
        cleanup();

        reject(
          new Error("Audio validation timed out.")
        );
      }, 15000);

      audio.src = url;
    });
  };

  useEffect(() => {
    const stored = sessionStorage.getItem("getmfoni-selected-audio");
    if (!stored) return;

    sessionStorage.removeItem("getmfoni-selected-audio");
    let active = true;

    void Promise.resolve()
      .then(async () => {
        const selected = JSON.parse(stored) as {
          id?: unknown;
          name?: unknown;
          sizeMB?: unknown;
          audioUrl?: unknown;
        };

        if (
          typeof selected.name !== "string" ||
          typeof selected.audioUrl !== "string"
        ) {
          throw new Error("The selected audio track is unavailable.");
        }

        const duration = await getAudioDuration(selected.audioUrl);
        if (!active) return;

        const sizeMB =
          typeof selected.sizeMB === "number" ? selected.sizeMB : 0;
        setTrack({
          id: typeof selected.id === "string" ? selected.id : "library-audio",
          name: selected.name,
          size: Math.round(sizeMB * 1024 * 1024),
          duration,
          url: selected.audioUrl,
          source: "library",
        });
      })
      .catch(() => {
        if (active) setError("Unable to load the selected audio track.");
      });

    return () => {
      active = false;
    };
  }, []);

  // ====================================
  // HANDLE AUDIO FILE
  // ====================================

  const handleFileSelect = async (file: File) => {
    if (loading) return;

    setError("");

    const extension = file.name
      .split(".")
      .pop()
      ?.toLowerCase();

    // Validate file format.

    if (
      !extension ||
      !SUPPORTED_FORMATS.includes(extension)
    ) {
      setError(
        "Unsupported file format. Please select MP3, OGG, WAV, AAC, FLAC or AIFF."
      );

      return;
    }

    // Validate file size.

    if (file.size === 0) {
      setError("The selected audio file is empty.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Audio file size must not exceed 150 MB.");
      return;
    }

    setLoading(true);

    const audioUrl = URL.createObjectURL(file);

    try {
      const duration = await getAudioDuration(audioUrl);

      // Validate audio duration.

      if (duration > MAX_DURATION) {
        throw new Error(
          "Audio duration must not exceed 10 minutes."
        );
      }

      // Remove the previous object URL.

      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }

      objectUrlRef.current = audioUrl;
      selectedFileRef.current = file;

      const newTrack: AudioTrack = {
        id: crypto.randomUUID(),
        name: file.name,
        size: file.size,
        duration,
        url: audioUrl,
        source: "upload",
      };

      setTrack(newTrack);

      setNotification("Audio selected successfully.");
    } catch (err) {
      URL.revokeObjectURL(audioUrl);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to read the selected audio file."
      );
    } finally {
      setLoading(false);
    }
  };

  // ====================================
  // REMOVE TRACK
  // ====================================

  const handleRemoveTrack = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    selectedFileRef.current = null;

    setTrack(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ====================================
  // SAVE DRAFT METADATA
  // ====================================

  const saveDraft = (step: number): boolean => {
    const draft: MusicVideoDraft = {
      type: "music-video",
      step,
      track: track
        ? {
            id: track.id,
            name: track.name,
            size: track.size,
            duration: track.duration,
            source: track.source,
          }
        : null,
      updatedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify(draft)
      );

      return true;
    } catch {
      setError("Unable to save your draft.");
      return false;
    }
  };

  const handleSaveDraft = () => {
    if (saveDraft(1)) {
      setNotification(
        "Draft details saved successfully."
      );
    }
  };

  // ====================================
  // CONTINUE TO STEP 2
  // ====================================

  const handleContinue = () => {
    if (!track) {
      setError(
        "Please select an audio track before continuing."
      );

      return;
    }

    if (!saveDraft(2)) return;

    router.push(
      "/dashboard/create-video/music-video/choose-style"
    );
  };

  return (
    <main
      className="
        flex min-h-[calc(100dvh-71px)]
        w-full min-w-0 flex-col gap-6
        bg-[#12121f] px-4 py-6
        text-white sm:px-6 xl:px-8
      "
    >
      {/* Hidden Audio File Input */}

      <input
        ref={fileInputRef}
        type="file"
        accept={AUDIO_ACCEPT}
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (file) {
            void handleFileSelect(file);
          }

          event.target.value = "";
        }}
      />

      {/* Page Header */}

      <MusicVideoHeader currentStep={1} />

      {/* Main Three Column Layout */}

      <div
        className="
          flex w-full min-w-0
          flex-1 flex-col gap-5
          xl:flex-row xl:items-stretch
        "
      >
        {/* Left Side Preview */}

        <MusicVideoPreview />

        {/* Center Audio Upload Section */}

        <section
          className="
            flex min-w-0 flex-1
            flex-col gap-4
          "
        >
          {/* Step Heading */}

          <div className="flex flex-col items-start gap-1">
            <span
              className="
                rounded-full
                bg-[linear-gradient(90deg,#7c3aed,#a855f7)]
                px-3 py-1 text-xs
                font-semibold leading-4 text-white
              "
            >
              STEP 1 OF 4
            </span>

            <h2
              className="
                pt-2 text-[24px]
                font-bold leading-8 text-white
              "
            >
              Add Audio
            </h2>

            <p className="text-sm leading-5 text-[#a7a5b2]">
              Upload your track or choose from your music
              library to get started.
            </p>
          </div>

          {/* Audio Upload */}

          <AudioUpload
            track={track}
            loading={loading}
            error={error}
            onFileSelect={handleFileSelect}
            onBrowse={openFileBrowser}
            onRemove={handleRemoveTrack}
          />

          {/* Audio Requirements */}

          <AudioRequirements />

          {/* Alternative Audio Sources */}

          <AudioSourceOptions
            onUpload={openFileBrowser}
            onLibrary={() => setShowLibrary(true)}
            disabled={loading}
          />
        </section>

        {/* Right Side Tips */}

        <MusicVideoTips />
      </div>

      {/* Footer Actions */}

      <MusicVideoFooter
        canContinue={Boolean(track)}
        loading={loading}
        onSaveDraft={handleSaveDraft}
        onContinue={handleContinue}
      />

      {/* Uploaded Tracks Modal */}

      {showLibrary && (
        <div
          onClick={() => setShowLibrary(false)}
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            bg-black/75 p-4 backdrop-blur-sm
          "
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="library-title"
            onClick={(event) => event.stopPropagation()}
            className="
              w-full max-w-[500px]
              rounded-2xl border
              border-[#2a2a45]
              bg-[#16162a] p-6
            "
          >
            <div className="flex items-center justify-between">
              <h2
                id="library-title"
                className="text-lg font-semibold text-white"
              >
                Your Uploaded Tracks
              </h2>

              <button
                type="button"
                aria-label="Close uploaded tracks"
                onClick={() => setShowLibrary(false)}
                className="cursor-pointer text-[#a7a5b2] hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Library Empty State */}

            <div className="flex flex-col items-center gap-4 py-10 text-center">
              <div
                className="
                  flex size-16 items-center
                  justify-center rounded-2xl
                  bg-[#1e1e32]
                "
              >
                <Music
                  size={28}
                  className="text-[#a855f7]"
                />
              </div>

              <h3 className="font-semibold text-white">
                No tracks available
              </h3>

              <p className="text-sm text-[#a7a5b2]">
                Connect your uploaded music library or
                select an audio file to get started.
              </p>

              <button
                type="button"
                onClick={() => {
                  setShowLibrary(false);
                  openFileBrowser();
                }}
                className={`${gradientButton} px-6 py-3`}
              >
                Upload a Track
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Notification */}

      {notification && (
        <div
          role="status"
          className="
            fixed bottom-6 right-4 z-[120]
            flex max-w-[calc(100%-32px)]
            items-center gap-3
            rounded-xl border border-[#2a2a45]
            bg-[#1e1e32] px-4 py-3
            text-sm text-white shadow-xl
            sm:right-6
          "
        >
          <CheckCircle2
            size={20}
            className="shrink-0 text-[#22c55e]"
          />

          <span>{notification}</span>

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotification("")}
            className="cursor-pointer text-[#a7a5b2] hover:text-white"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </main>
  );
}
