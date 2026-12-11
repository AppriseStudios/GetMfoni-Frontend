
"use client";

import { useEffect } from "react";
import Image from "next/image";

import {
  X,
  Music2,
  Heart,
  Video,
} from "lucide-react";

import { gradientButton } from "./music.data";
import type { MusicTrack } from "./music.types";

interface MusicPreviewProps {
  track: MusicTrack;
  isFavorite: boolean;
  onClose: () => void;
  onFavorite: (id: string) => void;
  onUseTrack: (track: MusicTrack) => void;
}

export default function MusicPreview({
  track,
  isFavorite,
  onClose,
  onFavorite,
  onUseTrack,
}: MusicPreviewProps) {
  useEffect(() => {
    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleEscape
      );
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="
        fixed inset-0 z-[100] flex
        items-center justify-center
        bg-black/75 p-4 backdrop-blur-sm
      "
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="music-preview-title"
        onClick={(event) =>
          event.stopPropagation()
        }
        className="
          max-h-[90dvh] w-full max-w-[460px]
          overflow-y-auto rounded-[20px]
          border border-[#2a2a45]
          bg-[#16162a] p-5 text-white
          shadow-2xl sm:p-7
        "
      >
        {/* Modal Header */}

        <div className="flex items-center justify-between">
          <h2
            id="music-preview-title"
            className="text-lg font-semibold"
          >
            Audio Preview
          </h2>

          <button
            type="button"
            autoFocus
            aria-label="Close audio preview"
            onClick={onClose}
            className="
              flex size-8 cursor-pointer
              items-center justify-center
              rounded-full bg-[#252538]
              text-[#a7a5b2]
              hover:text-white
            "
          >
            <X size={18} />
          </button>
        </div>

        {/* Track Artwork */}

        <div className="mt-6 flex flex-col items-center text-center">
          <div
            className="
              relative size-[150px]
              overflow-hidden rounded-[20px]
              bg-[#252538]
            "
          >
            <Image
              src={track.image}
              alt={track.name}
              fill
              sizes="150px"
              className="object-cover"
            />
          </div>

          <h3 className="mt-5 text-xl font-semibold">
            {track.name}
          </h3>

          <p className="mt-2 text-sm text-[#a7a5b2]">
            Audio • {track.size}
          </p>
        </div>

        {/* Audio Player */}

        <div
          className="
            mt-6 rounded-[14px]
            border border-[#2a2a45]
            bg-[#1e1e32] p-4
          "
        >
          {track.audioUrl ? (
            <audio
              src={track.audioUrl}
              controls
              preload="metadata"
              className="w-full"
            />
          ) : (
            <div className="flex flex-col items-center gap-3 py-3 text-center">
              <Music2
                size={26}
                className="text-[#a855f7]"
              />

              <p className="text-sm text-[#a7a5b2]">
                Audio playback is not available
                for this sample track yet.
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            aria-label={
              isFavorite
                ? "Remove from favorites"
                : "Add to favorites"
            }
            aria-pressed={isFavorite}
            onClick={() => onFavorite(track.id)}
            className="
              flex size-11 shrink-0
              cursor-pointer items-center
              justify-center rounded-full
              border border-[#3a3a50]
              transition-colors
              hover:border-[#ec4899]
            "
          >
            <Heart
              size={19}
              className={
                isFavorite
                  ? "fill-[#ec4899] text-[#ec4899]"
                  : "text-[#a7a5b2]"
              }
            />
          </button>

          <button
            type="button"
            onClick={() => onUseTrack(track)}
            className={`${gradientButton} flex-1`}
          >
            <Video size={17} />

            Use in Video
          </button>
        </div>
      </div>
    </div>
  );
}
