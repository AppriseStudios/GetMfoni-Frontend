
"use client";

import Image from "next/image";
import UploadIcon from "./UploadIcon";
import UploadActions from "./UploadActions";
import type { MediaFile } from "./uploads.types";

interface UploadCardProps {
  file: MediaFile;
  onPreview: (file: MediaFile) => void;
  onRename: (file: MediaFile) => void;
  onDelete: (file: MediaFile) => void;
}

export default function UploadCard({
  file,
  onPreview,
  onRename,
  onDelete,
}: UploadCardProps) {
  return (
    <article
      className="
        flex min-w-0 items-center gap-3
        rounded-[14px] border border-[#2a2a45]
        bg-[#1e1e32] p-3
        transition-colors duration-200
        hover:border-[#484060]
        sm:gap-4 sm:p-4
      "
    >
      {/* Media Thumbnail */}

      <button
        type="button"
        aria-label={`Preview ${file.name}`}
        onClick={() => onPreview(file)}
        className="
          relative size-[52px] shrink-0
          cursor-pointer overflow-hidden
          rounded-[14px] bg-[#252538]
          sm:size-16
        "
      >
        {file.url && file.type === "Video" ? (
          <video
            src={file.url}
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        ) : (
          <Image
            src={file.image}
            alt={file.name}
            fill
            unoptimized={
              file.image.startsWith("blob:")
            }
            sizes="64px"
            className="object-cover"
          />
        )}
      </button>

      {/* File Information */}

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <button
          type="button"
          onClick={() => onPreview(file)}
          className="
            w-full cursor-pointer truncate
            text-left text-[14px] font-medium
            leading-5 text-white
            transition-colors hover:text-[#c084fc]
          "
        >
          {file.name}
        </button>

        <div
          className="
            flex flex-wrap items-center
            gap-x-2 gap-y-1 text-[11px]
            leading-4 text-[#a7a5b2]
            sm:text-[12px]
          "
        >
          <span className="flex items-center gap-1.5">
            <UploadIcon
              name="file.svg"
              size={12}
            />

            {file.type}
          </span>

          <span aria-hidden="true">•</span>

          <span>{file.size}</span>

          <span aria-hidden="true">•</span>

          <span>{file.date}</span>
        </div>
      </div>

      {/* File Actions */}

      <UploadActions
        file={file}
        onPreview={onPreview}
        onRename={onRename}
        onDelete={onDelete}
      />
    </article>
  );
}
