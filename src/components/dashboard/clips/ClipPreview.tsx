
"use client";

import { useEffect } from "react";
import Image from "next/image";

import {
  X,
  Film,
  Clock,
  Video,
} from "lucide-react";

import { gradientButton } from "./clips.data";
import type { Clip } from "./clips.types";

interface ClipPreviewProps {
  clip: Clip;
  onClose: () => void;
  onUseClip: (clip: Clip) => void;
}

export default function ClipPreview({
  clip,
  onClose,
  onUseClip,
}: ClipPreviewProps) {
  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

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

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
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
        aria-labelledby="clip-preview-title"
        onClick={(event) =>
          event.stopPropagation()
        }
        className="
          max-h-[90dvh] w-full max-w-[720px]
          overflow-y-auto rounded-[20px]
          border border-[#2a2a45]
          bg-[#16162a] p-4 text-white
          shadow-2xl sm:p-6
        "
      >
        {/* Modal Header */}

        <div className="mb-5 flex items-center justify-between">
          <h2
            id="clip-preview-title"
            className="text-lg font-semibold"
          >
            Clip Preview
          </h2>

          <button
            type="button"
            autoFocus
            aria-label="Close preview"
            onClick={onClose}
            className="
              flex size-8 cursor-pointer
              items-center justify-center
              rounded-full bg-[#252538]
              text-[#a7a5b2] hover:text-white
            "
          >
            <X size={18} />
          </button>
        </div>

        {/* Video Preview */}

        <div
          className="
            relative aspect-video w-full
            overflow-hidden rounded-[14px]
            bg-black
          "
        >
          {clip.videoUrl ? (
            <video
              src={clip.videoUrl}
              poster={clip.image}
              controls
              playsInline
              preload="metadata"
              className="size-full object-contain"
            />
          ) : (
            <>
              <Image
                src={clip.image}
                alt={clip.title}
                fill
                sizes="720px"
                className="object-cover"
              />

              <span
                className="
                  absolute bottom-3 right-3
                  rounded-md bg-black/70
                  px-2 py-1 text-xs
                  font-semibold text-white
                "
              >
                {clip.duration}
              </span>
            </>
          )}
        </div>

        {/* Clip Details */}

        <div className="mt-5">
          <h3 className="text-xl font-semibold">
            {clip.title}
          </h3>

          <div
            className="
              mt-2 flex flex-wrap items-center
              gap-4 text-sm text-[#a7a5b2]
            "
          >
            <span className="flex items-center gap-2">
              <Film size={15} />
              Stock Clip
            </span>

            <span className="flex items-center gap-2">
              <Clock size={15} />
              {clip.duration}
            </span>
          </div>
        </div>

        {!clip.videoUrl && (
          <p
            className="
              mt-4 rounded-xl border
              border-[#2a2a45] bg-[#1e1e32]
              p-3 text-[13px] text-[#a7a5b2]
            "
          >
            Video playback will be available
            once this clip has a video source.
          </p>
        )}

        {/* Modal Footer */}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="
              cursor-pointer rounded-full
              border border-[#2a2a45]
              px-5 py-2.5 text-sm
              text-[#a7a5b2] hover:text-white
            "
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={!clip.videoUrl}
            onClick={() => onUseClip(clip)}
            className={gradientButton}
          >
            <Video size={16} />
            Use This Clip
          </button>
        </div>
      </div>
    </div>
  );
}
