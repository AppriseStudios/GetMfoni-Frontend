
"use client";

import { useEffect, useRef, useState } from "react";
import UploadIcon from "./UploadIcon";
import type { MediaFile } from "./uploads.types";

interface UploadActionsProps {
  file: MediaFile;
  onPreview: (file: MediaFile) => void;
  onRename: (file: MediaFile) => void;
  onDelete: (file: MediaFile) => void;
}

export default function UploadActions({
  file,
  onPreview,
  onRename,
  onDelete,
}: UploadActionsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (
      event: MouseEvent
    ) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(
          event.target as Node
        )
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  const menuItem = `
    block w-full cursor-pointer rounded-lg
    px-3 py-2 text-left text-[13px]
    transition-colors hover:bg-[#35354d]
  `;

  return (
    <div
      ref={menuRef}
      className="relative shrink-0"
    >
      <button
        type="button"
        aria-label={`Options for ${file.name}`}
        aria-expanded={isOpen}
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        className="
          flex size-8 cursor-pointer items-center
          justify-center rounded-lg
          transition-colors hover:bg-[#303047]
        "
      >
        <UploadIcon name="more.svg" size={16} />
      </button>

      {isOpen && (
        <div
          className="
            absolute right-0 top-10 z-40
            w-[170px] rounded-[12px]
            border border-[#2a2a45]
            bg-[#252538] p-1.5 shadow-xl
          "
        >
          <button
            type="button"
            onClick={() => {
              onPreview(file);
              setIsOpen(false);
            }}
            className={menuItem}
          >
            Preview
          </button>

          {file.type === "Audio" && (
            <button
              type="button"
              onClick={() => {
                onRename(file);
                setIsOpen(false);
              }}
              className={menuItem}
            >
              Rename
            </button>
          )}

          <a
            href={file.url}
            target="_blank"
            rel="noreferrer"
            onClick={() => setIsOpen(false)}
            className={menuItem}
          >
            Open File
          </a>

          <div className="my-1 h-px bg-[#3a3a50]" />

          <button
            type="button"
            onClick={() => {
              onDelete(file);
              setIsOpen(false);
            }}
            className="
              block w-full cursor-pointer
              rounded-lg px-3 py-2 text-left
              text-[13px] text-red-400
              hover:bg-red-500/10
            "
          >
            Delete Track
          </button>
        </div>
      )}
    </div>
  );
}
