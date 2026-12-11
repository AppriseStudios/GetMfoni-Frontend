
"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { MediaFile } from "./uploads.types";

interface PreviewModalProps {
  file: MediaFile;
  onClose: () => void;
}

export default function PreviewModal({
  file,
  onClose,
}: PreviewModalProps) {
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
        bg-black/80 p-4 backdrop-blur-sm
      "
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-title"
        onClick={(event) =>
          event.stopPropagation()
        }
        className="
          max-h-[90dvh] w-full max-w-[640px]
          overflow-y-auto rounded-[20px]
          border border-[#2a2a45]
          bg-[#16162a] p-5 text-white sm:p-6
        "
      >
        {/* Preview Header */}

        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2
              id="preview-title"
              className="truncate text-lg font-semibold"
            >
              {file.name}
            </h2>

            <p className="mt-1 text-xs text-[#a7a5b2]">
              {file.type} • {file.size}
            </p>
          </div>

          <button
            type="button"
            aria-label="Close preview"
            onClick={onClose}
            className="
              flex size-8 shrink-0 cursor-pointer
              items-center justify-center
              rounded-full bg-[#252538] text-xl
            "
          >
            ×
          </button>
        </div>

        {/* Video Preview */}

        {file.type === "Video" && file.url ? (
          <video
            src={file.url}
            controls
            playsInline
            className="
              max-h-[60dvh] w-full
              rounded-xl bg-black
            "
          />
        ) : (
          <div
            className="
              relative mx-auto aspect-square
              w-full max-w-[380px]
              overflow-hidden rounded-xl
              bg-[#1e1e32]
            "
          >
            <Image
              src={file.image}
              alt={file.name}
              fill
              unoptimized={
                file.image.startsWith("blob:")
              }
              sizes="380px"
              className="object-contain"
            />
          </div>
        )}

        {/* Audio Player */}

        {file.type === "Audio" && file.url && (
          <audio
            src={file.url}
            controls
            className="mt-5 w-full"
          />
        )}

        {!file.url && (
          <p className="mt-4 text-center text-xs text-[#a7a5b2]">
            Sample thumbnail from the Figma
            design. Original media playback
            is not available.
          </p>
        )}
      </div>
    </div>
  );
}
