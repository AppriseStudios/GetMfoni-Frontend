
"use client";

import { useEffect, useRef, useState } from "react";
import UploadIcon from "./UploadIcon";

import {
  formatFileSize,
  gradientButton,
} from "./uploads.data";

interface UploadModalProps {
  onClose: () => void;
  onUpload: (files: File[]) => void;
}

export default function UploadModal({
  onClose,
  onUpload,
}: UploadModalProps) {
  const [selectedFiles, setSelectedFiles] =
    useState<File[]>([]);

  const [isDragging, setIsDragging] =
    useState(false);

  const [error, setError] = useState("");

  const fileInputRef =
    useRef<HTMLInputElement>(null);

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

  const handleFileSelection = (
    files: FileList | File[]
  ) => {
    const incomingFiles = Array.from(files);

    const validFiles = incomingFiles.filter(
      (file) =>
        /^(audio|video|image)\//.test(file.type)
    );

    setError(
      validFiles.length !== incomingFiles.length
        ? "Only audio, video and image files are supported."
        : ""
    );

    setSelectedFiles((previous) => {
      const combined = [
        ...previous,
        ...validFiles,
      ];

      return combined.filter(
        (file, index, array) =>
          array.findIndex(
            (item) =>
              item.name === file.name &&
              item.size === file.size &&
              item.lastModified ===
                file.lastModified
          ) === index
      );
    });
  };

  const removeFile = (index: number) => {
    setSelectedFiles((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  return (
    <div
      className="
        fixed inset-0 z-[100] flex
        items-center justify-center
        bg-black/70 p-4 backdrop-blur-sm
      "
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-modal-title"
        onClick={(event) =>
          event.stopPropagation()
        }
        className="
          max-h-[90dvh] w-full max-w-[520px]
          overflow-y-auto rounded-[20px]
          border border-[#2a2a45]
          bg-[#16162a] p-5 text-white
          shadow-2xl sm:p-7
        "
      >
        {/* Modal Header */}

        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2
              id="upload-modal-title"
              className="text-xl font-bold"
            >
              Upload New Files
            </h2>

            <p className="mt-1 text-sm text-[#a7a5b2]">
              Add music, videos and images to
              your library preview.
            </p>
          </div>

          <button
            type="button"
            aria-label="Close upload dialog"
            onClick={onClose}
            className="
              flex size-8 shrink-0 cursor-pointer
              items-center justify-center
              rounded-full bg-[#1e1e32]
              text-xl text-[#a7a5b2]
              hover:text-white
            "
          >
            ×
          </button>
        </div>

        {/* Hidden File Input */}

        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*,video/*,image/*"
          multiple
          className="hidden"
          onChange={(event) => {
            if (event.target.files) {
              handleFileSelection(
                event.target.files
              );
            }

            event.target.value = "";
          }}
        />

        {/* Drag and Drop Area */}

        <button
          type="button"
          onClick={() =>
            fileInputRef.current?.click()
          }
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() =>
            setIsDragging(false)
          }
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);

            handleFileSelection(
              event.dataTransfer.files
            );
          }}
          className={`
            flex min-h-[200px] w-full
            cursor-pointer flex-col items-center
            justify-center gap-3 rounded-[16px]
            border-2 border-dashed p-6
            text-center transition-colors
            ${
              isDragging
                ? "border-[#a855f7] bg-[#783bdb]/15"
                : "border-[#3a3a50] bg-[#1e1e32] hover:border-[#a855f7]"
            }
          `}
        >
          <span
            className="
              flex size-12 items-center
              justify-center rounded-[14px]
              bg-[#783bdb]/20
            "
          >
            <UploadIcon
              name="upload-new.svg"
              size={24}
            />
          </span>

          <span className="text-sm font-semibold">
            Drag and drop files here
          </span>

          <span className="text-xs text-[#a7a5b2]">
            or{" "}
            <span className="font-semibold text-[#c084fc]">
              browse files
            </span>
          </span>

          <span className="text-xs text-[#77778d]">
            Audio, Video and Image files
          </span>
        </button>

        {error && (
          <p
            role="alert"
            className="mt-3 text-xs text-red-400"
          >
            {error}
          </p>
        )}

        {/* Selected Files */}

        {selectedFiles.length > 0 && (
          <div className="mt-5 flex flex-col gap-2">
            <h3 className="mb-1 text-sm font-semibold">
              Selected Files ({selectedFiles.length})
            </h3>

            {selectedFiles.map((file, index) => (
              <div
                key={`${file.name}-${file.lastModified}-${index}`}
                className="
                  flex items-center gap-3
                  rounded-[10px] border
                  border-[#2a2a45]
                  bg-[#1e1e32] p-3
                "
              >
                <UploadIcon
                  name="file.svg"
                  size={20}
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium">
                    {file.name}
                  </p>

                  <p className="mt-1 text-xs text-[#a7a5b2]">
                    {formatFileSize(file.size)}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => removeFile(index)}
                  className="
                    cursor-pointer px-2 text-xl
                    text-[#a7a5b2]
                    hover:text-red-400
                  "
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Footer Buttons */}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="
              cursor-pointer rounded-full
              border border-[#3a3a50]
              px-5 py-2.5 text-sm
              hover:bg-[#252538]
            "
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={selectedFiles.length === 0}
            onClick={() => onUpload(selectedFiles)}
            className={`${gradientButton} px-6 py-2.5`}
          >
            <UploadIcon
              name="upload-new.svg"
              size={16}
            />

            Add Files
          </button>
        </div>
      </div>
    </div>
  );
}
