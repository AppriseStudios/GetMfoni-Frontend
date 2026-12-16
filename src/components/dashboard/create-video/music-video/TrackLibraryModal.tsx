"use client";

import { useEffect } from "react";
import { Music, X } from "lucide-react";

import { ErrorBox, LoadingBox } from "@/components/ui/Feedback";
import { useApi } from "@/hooks/useApi";
import { api, mediaUrl } from "@/lib/api";
import { formatAge, formatBytes } from "@/lib/format";
import type { Track } from "@/types";
import { gradientButton } from "./music-video.data";

export default function TrackLibraryModal({
  onClose,
  onSelect,
  onUpload,
}: {
  onClose: () => void;
  onSelect: (track: Track) => void;
  onUpload: () => void;
}) {
  const { data: tracks, error, reload } = useApi("tracks", api.tracks);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="library-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[85dvh] w-full max-w-[500px] flex-col gap-5 rounded-2xl border border-[#2a2a45] bg-[#16162a] p-6"
      >
        <div className="flex items-center justify-between">
          <h2 id="library-title" className="text-lg font-semibold text-white">
            Your Uploaded Tracks
          </h2>
          <button
            type="button"
            aria-label="Close uploaded tracks"
            onClick={onClose}
            className="cursor-pointer text-[#a7a5b2] hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {!tracks ? (
          error ? <ErrorBox error={error} onRetry={reload} /> : <LoadingBox label="Loading your tracks..." />
        ) : tracks.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-[#1e1e32]">
              <Music size={28} className="text-[#a855f7]" />
            </div>
            <h3 className="font-semibold text-white">No tracks yet</h3>
            <p className="text-sm text-[#a7a5b2]">Tracks you upload will appear here.</p>
            <button type="button" onClick={onUpload} className={`${gradientButton} px-6 py-3`}>
              Upload a Track
            </button>
          </div>
        ) : (
          <ul className="flex flex-col gap-2 overflow-y-auto">
            {tracks.map((track) => (
              <li key={track.id}>
                <button
                  type="button"
                  onClick={() => onSelect(track)}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-[#2a2a45] bg-[#1e1e32] p-3 text-left transition-colors hover:border-[#783bdb]"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#252538]">
                    {track.artwork_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={mediaUrl(track.artwork_url)} alt="" className="size-full object-cover" />
                    ) : (
                      <Music size={20} className="text-[#a855f7]" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-white">{track.name}</span>
                    <span className="block truncate text-xs text-[#a7a5b2]">
                      {[track.artist_name, formatBytes(track.audio_size), formatAge(track.created_at)]
                        .filter(Boolean)
                        .join(" • ")}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
