
"use client";

import { useRef, useState } from "react";

import {
  CloudUpload,
  Upload,
  Check,
  Trash2,
} from "lucide-react";

import type { UploadedClip } from "./clips.types";

interface MyUploadsProps {
  uploads: UploadedClip[];
  selectedClips: string[];
  onUpload: (files: File[]) => Promise<void>;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function MyUploads({
  uploads,
  selectedClips,
  onUpload,
  onSelect,
  onRemove,
}: MyUploadsProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] =
    useState(false);

  const [isUploading, setIsUploading] =
    useState(false);

  const handleFiles = async (
    files: FileList | File[]
  ) => {
    setIsUploading(true);

    try {
      await onUpload(Array.from(files));
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Upload Area */}

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);

          if (!isUploading) {
            void handleFiles(event.dataTransfer.files);
          }
        }}
        className={`
          flex min-h-[280px] w-full
          flex-col items-center justify-center
          gap-4 rounded-2xl border-2
          border-dashed bg-[#1e1e32]/50
          px-5 py-10 text-center
          transition-colors
          ${
            isDragging
              ? "border-[#a855f7] bg-[#a855f7]/10"
              : "border-[#2a2a45]"
          }
        `}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="video/mp4,video/quicktime,video/webm"
          className="hidden"
          onChange={(event) => {
            if (event.target.files) {
              void handleFiles(event.target.files);
            }

            event.target.value = "";
          }}
        />

        <div
          className="
            flex size-16 items-center
            justify-center rounded-full
            bg-[#a855f7]/10
            text-[#c084fc]
          "
        >
          <CloudUpload size={30} />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-white">
            Upload your video clips
          </h3>

          <p className="text-sm text-[#a7a5b2]">
            Drag and drop your videos here,
            or browse files.
          </p>
        </div>

        <button
          type="button"
          disabled={isUploading}
          onClick={() => inputRef.current?.click()}
          className="
            inline-flex items-center
            justify-center gap-2 rounded-full
            bg-[linear-gradient(90deg,#a855f7,#ec4899)]
            px-6 py-[10px]
            text-sm font-semibold text-white
            disabled:opacity-50
          "
        >
          <Upload size={16} />

          {isUploading
            ? "Processing..."
            : "Browse Files"}
        </button>

        <p className="text-xs text-[#a7a5b2]">
          MP4, MOV, WebM · Up to 100 MB per file
        </p>
      </div>

      {/* Uploaded Clips */}

      {uploads.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-white">
            Your Uploaded Clips
          </h2>

          <div
            className="
              grid grid-cols-2 gap-3
              sm:grid-cols-3
              lg:grid-cols-4
              xl:grid-cols-6
            "
          >
            {uploads.map((clip) => {
              const isSelected =
                selectedClips.includes(clip.id);

              return (
                <div
                  key={clip.id}
                  className={`
                    relative overflow-hidden
                    rounded-[14px] border-2
                    bg-[#1e1e32]
                    ${
                      isSelected
                        ? "border-[#a855f7]"
                        : "border-[#2a2a45]"
                    }
                  `}
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelect(clip.id)}
                    className="block w-full text-left"
                  >
                    <div
                      className="
                        relative aspect-video
                        overflow-hidden
                      "
                    >
                      <video
                        src={clip.url}
                        preload="metadata"
                        muted
                        playsInline
                        className="
                          h-full w-full object-cover
                        "
                      />

                      {isSelected && (
                        <div
                          className="
                            absolute inset-0
                            flex items-center
                            justify-center
                            bg-[#a855f7]/20
                          "
                        >
                          <div
                            className="
                              flex size-10
                              items-center
                              justify-center
                              rounded-full
                              bg-[linear-gradient(135deg,#a855f7,#ec4899)]
                            "
                          >
                            <Check
                              size={18}
                              className="text-white"
                            />
                          </div>
                        </div>
                      )}

                      <span
                        className="
                          absolute bottom-2 right-2
                          rounded-md bg-black/70
                          px-2 py-1 text-xs
                          font-semibold text-white
                        "
                      >
                        {clip.duration}
                      </span>
                    </div>

                    <div className="p-3">
                      <p
                        title={clip.name}
                        className="
                          truncate text-sm
                          font-semibold text-white
                        "
                      >
                        {clip.name}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    aria-label={`Remove ${clip.name}`}
                    onClick={() => onRemove(clip.id)}
                    className="
                      absolute right-2 top-2
                      flex size-7 items-center
                      justify-center rounded-full
                      bg-black/70 text-white
                      transition-colors
                      hover:bg-red-500
                    "
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
