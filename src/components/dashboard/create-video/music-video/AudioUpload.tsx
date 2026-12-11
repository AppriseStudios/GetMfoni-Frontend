
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Music,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";

import {
  ICON_PATH,
  AUDIO_ACCEPT,
  gradientButton,
  formatDuration,
  formatFileSize,
} from "./music-video.data";

import type { AudioTrack } from "./music-video.types";

interface AudioUploadProps {
  track: AudioTrack | null;
  loading: boolean;
  error: string;
  onFileSelect: (file: File) => void;
  onBrowse: () => void;
  onRemove: () => void;
}

export default function AudioUpload({
  track,
  loading,
  error,
  onFileSelect,
  onBrowse,
  onRemove,
}: AudioUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    audioRef.current?.load();
  }, [track?.url]);

  return (
    <div className="flex w-full flex-col gap-3">
      <div
        onDragOver={(event) => {
          event.preventDefault();

          if (!loading) {
            setIsDragging(true);
          }
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);

          if (loading) return;

          const file = event.dataTransfer.files[0];

          if (file) {
            onFileSelect(file);
          }
        }}
        className={`
          flex min-h-[282px] w-full
          flex-col items-center justify-center
          gap-3 rounded-[12px]
          border border-dashed
          px-5 py-10 text-center
          transition-all duration-200
          ${
            isDragging
              ? "border-[#c084fc] bg-[#a855f7]/15"
              : "border-[#4a2a7a] bg-[#a855f7]/[0.04]"
          }
        `}
      >
        {/* Loading State */}

        {loading ? (
          <>
            <Loader2
              size={42}
              className="animate-spin text-[#a855f7]"
            />

            <h3 className="text-base font-semibold text-white">
              Checking your audio...
            </h3>

            <p className="text-xs text-[#a7a5b2]">
              Please wait while we validate your track.
            </p>
          </>
        ) : track ? (
          <>
            {/* Selected Audio */}

            <div
              className="
                flex w-full items-center gap-3
                rounded-xl border border-[#2a2a45]
                bg-[#1e1e32] p-4 text-left
              "
            >
              <div
                className="
                  flex size-12 shrink-0
                  items-center justify-center
                  rounded-xl
                  bg-[linear-gradient(135deg,#7c3aed,#ec4899)]
                "
              >
                <Music size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <h3
                  title={track.name}
                  className="truncate text-sm font-semibold text-white"
                >
                  {track.name}
                </h3>

                <p className="mt-1 text-xs text-[#a7a5b2]">
                  {formatDuration(track.duration)}
                  {" • "}
                  {formatFileSize(track.size)}
                </p>
              </div>

              <button
                type="button"
                aria-label="Remove selected track"
                onClick={onRemove}
                className="
                  flex size-8 shrink-0 cursor-pointer
                  items-center justify-center
                  rounded-full text-[#a7a5b2]
                  hover:bg-red-500/10 hover:text-red-400
                "
              >
                <X size={18} />
              </button>
            </div>

            <audio
              ref={audioRef}
              src={track.url}
              controls
              preload="metadata"
              className="mt-2 w-full"
            />

            <p className="text-xs text-[#22c55e]">
              Audio selected successfully.
            </p>

            <button
              type="button"
              onClick={onBrowse}
              className="
                cursor-pointer text-sm font-medium
                text-[#c084fc] hover:text-white
              "
            >
              Choose a different track
            </button>
          </>
        ) : (
          <>
            {/* Original Figma Upload Icon */}

            <div className="relative size-12">
              <img
                src={`${ICON_PATH}/upload-cloud.svg`}
                alt=""
                className="
                  absolute left-1/2 top-1/2
                  -translate-x-1/2 -translate-y-1/2
                "
              />

              <img
                src={`${ICON_PATH}/upload-arrow.svg`}
                alt=""
                className="
                  absolute bottom-[13px] left-1/2
                  -translate-x-1/2
                "
              />
            </div>

            <h3 className="text-base font-semibold leading-6 text-white">
              Drag &amp; drop your audio file here
            </h3>

            <span className="text-sm text-[#a7a5b2]">
              or
            </span>

            <button
              type="button"
              onClick={onBrowse}
              className={`${gradientButton} px-8 py-3`}
            >
              <img
                src={`${ICON_PATH}/select-track.svg`}
                alt=""
              />

              Select a Track
            </button>

            <p className="text-xs leading-4 text-[#a7a5b2]">
              We&apos;ll analyse the audio to find beats,
              tempo and loudness.
            </p>
          </>
        )}
      </div>

      {/* Validation Error */}

      {error && (
        <div
          role="alert"
          className="
            flex items-start gap-2
            rounded-xl border border-red-500/20
            bg-red-500/10 p-3
            text-sm text-red-400
          "
        >
          <AlertCircle size={18} className="shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
}
