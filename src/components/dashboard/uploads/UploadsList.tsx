
"use client";

import UploadCard from "./UploadCard";
import UploadIcon from "./UploadIcon";
import { gradientButton } from "./uploads.data";
import type { MediaFile } from "./uploads.types";

interface UploadsListProps {
  files: MediaFile[];
  onPreview: (file: MediaFile) => void;
  onRename: (file: MediaFile) => void;
  onDelete: (file: MediaFile) => void;
  onUpload: () => void;
}

export default function UploadsList({
  files,
  onPreview,
  onRename,
  onDelete,
  onUpload,
}: UploadsListProps) {
  if (files.length === 0) {
    return (
      <div
        className="
          flex min-h-[300px] flex-col
          items-center justify-center gap-4
          rounded-[16px] border border-dashed
          border-[#30303d] px-6 py-12
          text-center
        "
      >
        <span
          className="
            flex size-16 items-center
            justify-center rounded-2xl
            bg-[#1e1e32]
          "
        >
          <UploadIcon
            name="upload-new.svg"
            size={28}
          />
        </span>

        <div>
          <h3 className="text-lg font-semibold text-white">
            No files found
          </h3>

          <p className="mt-2 text-sm text-[#a7a5b2]">
            Upload a song and its cover art to get started.
          </p>
        </div>

        <button
          type="button"
          onClick={onUpload}
          className={`${gradientButton} px-6 py-3`}
        >
          <UploadIcon
            name="upload-new.svg"
            size={16}
          />

          Upload New
        </button>
      </div>
    );
  }

  return (
    <section
      aria-label="Uploaded media files"
      className="flex flex-col gap-3"
    >
      {files.map((file) => (
        <UploadCard
          key={file.id}
          file={file}
          onPreview={onPreview}
          onRename={onRename}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
