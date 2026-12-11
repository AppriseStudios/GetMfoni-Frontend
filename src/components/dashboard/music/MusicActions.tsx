
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Play,
  Heart,
  Download,
  Video,
} from "lucide-react";

import MusicIcon from "./MusicIcon";
import type { MusicTrack } from "./music.types";

interface MusicActionsProps {
  track: MusicTrack;
  isFavorite: boolean;
  onPreview: (track: MusicTrack) => void;
  onFavorite: (id: string) => void;
  onUseTrack: (track: MusicTrack) => void;
}

export default function MusicActions({
  track,
  isFavorite,
  onPreview,
  onFavorite,
  onUseTrack,
}: MusicActionsProps) {
  const [isOpen, setIsOpen] =
    useState(false);

  const menuRef =
    useRef<HTMLDivElement>(null);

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
    flex w-full cursor-pointer items-center
    gap-3 rounded-lg px-3 py-2.5
    text-left text-[13px] text-[#a7a5b2]
    transition-colors hover:bg-[#35354d]
    hover:text-white
  `;

  return (
    <div
      ref={menuRef}
      className="relative shrink-0"
    >
      <button
        type="button"
        aria-label={`Options for ${track.name}`}
        aria-expanded={isOpen}
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        className="
          flex size-8 cursor-pointer
          items-center justify-center
          rounded-lg transition-colors
          hover:bg-[#303047]
        "
      >
        <MusicIcon
          name="more.svg"
          size={16}
        />
      </button>

      {isOpen && (
        <div
          className="
            absolute right-0 top-full z-40
            mt-2 w-[200px] rounded-[12px]
            border border-[#2a2a45]
            bg-[#252538] p-1.5 shadow-xl
          "
        >
          {/* Preview */}

          <button
            type="button"
            onClick={() => {
              onPreview(track);
              setIsOpen(false);
            }}
            className={menuItem}
          >
            <Play size={15} />

            Preview Audio
          </button>

          {/* Favorite */}

          <button
            type="button"
            onClick={() => {
              onFavorite(track.id);
              setIsOpen(false);
            }}
            className={menuItem}
          >
            <Heart
              size={15}
              className={
                isFavorite
                  ? "fill-[#ec4899] text-[#ec4899]"
                  : ""
              }
            />

            {isFavorite
              ? "Remove Favorite"
              : "Add to Favorites"}
          </button>

          {/* Download */}

          {track.audioUrl && (
            <a
              href={track.audioUrl}
              download
              onClick={() => setIsOpen(false)}
              className={menuItem}
            >
              <Download size={15} />

              Download Audio
            </a>
          )}

          <div className="my-1 h-px bg-[#3a3a50]" />

          {/* Use in Video */}

          <button
            type="button"
            onClick={() => {
              onUseTrack(track);
              setIsOpen(false);
            }}
            className="
              flex w-full cursor-pointer
              items-center gap-3 rounded-lg
              px-3 py-2.5 text-left
              text-[13px] text-[#c084fc]
              hover:bg-[#783bdb]/15
            "
          >
            <Video size={15} />

            Use in Video
          </button>
        </div>
      )}
    </div>
  );
}
