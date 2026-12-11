
"use client";

import UploadIcon from "./UploadIcon";
import { gradientButton } from "./uploads.data";

interface UploadsHeaderProps {
  onUpload: () => void;
}

export default function UploadsHeader({
  onUpload,
}: UploadsHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-[24px] font-bold leading-8 text-white">
          Uploads
        </h1>

        <p className="text-[14px] leading-5 text-[#a7a5b2]">
          Manage all your uploaded music, videos,
          and media files.
        </p>
      </div>

      <button
        type="button"
        onClick={onUpload}
        className={`${gradientButton} shrink-0 px-5 py-[10px]`}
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
