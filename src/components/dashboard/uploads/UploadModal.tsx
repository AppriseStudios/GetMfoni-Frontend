"use client";

import { useEffect, useRef, useState } from "react";

import TrackDetailsFields, {
  type TrackDetails,
} from "@/components/dashboard/track/TrackDetailsFields";
import { ErrorBox } from "@/components/ui/Feedback";
import { api, errorMessage } from "@/lib/api";
import {
  AUDIO_ACCEPT,
  MAX_AUDIO_MB,
  MAX_AUDIO_SECONDS,
  checkAudioFile,
  readAudioDuration,
  titleFromFile,
} from "@/lib/audio";
import { formatBytes } from "@/lib/format";
import { useSession } from "@/lib/session";
import type { Track } from "@/types";
import UploadIcon from "./UploadIcon";
import { gradientButton } from "./uploads.data";

export default function UploadModal({
  onClose,
  onUploaded,
}: {
  onClose: () => void;
  onUploaded: (track: Track) => void;
}) {
  const session = useSession();
  const inputRef = useRef<HTMLInputElement>(null);
  const [audio, setAudio] = useState<File | null>(null);
  const [details, setDetails] = useState<TrackDetails>({
    name: "",
    artistName: session?.user.name ?? "",
    artwork: null,
  });
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const uploading = progress !== null;

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !uploading) onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose, uploading]);

  const selectAudio = async (file: File | undefined) => {
    if (!file || uploading) return;
    const problem = checkAudioFile(file);
    if (problem) {
      setError(problem);
      return;
    }
    const url = URL.createObjectURL(file);
    const duration = await readAudioDuration(url);
    URL.revokeObjectURL(url);
    if (duration > MAX_AUDIO_SECONDS) {
      setError("Audio duration must not exceed 10 minutes.");
      return;
    }
    setError("");
    setAudio(file);
    setDetails((previous) => ({ ...previous, name: titleFromFile(file) }));
  };

  const ready = audio && details.artwork && details.name.trim();

  const upload = async () => {
    if (!audio || !details.artwork) return;
    setError("");
    setProgress(0);
    try {
      const track = await api.uploadTrack(
        {
          name: details.name.trim(),
          artistName: details.artistName.trim(),
          audio,
          artwork: details.artwork,
        },
        setProgress,
      );
      onUploaded(track);
    } catch (err) {
      setError(errorMessage(err));
      setProgress(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={() => !uploading && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90dvh] w-full max-w-[560px] flex-col gap-5 overflow-y-auto rounded-[20px] border border-[#2a2a45] bg-[#16162a] p-5 text-white shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="upload-modal-title" className="text-xl font-bold">
              Upload New Track
            </h2>
            <p className="mt-1 text-sm text-[#a7a5b2]">
              Add a song and its cover art. Both are used in your videos.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close upload dialog"
            disabled={uploading}
            onClick={onClose}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#1e1e32] text-xl text-[#a7a5b2] hover:text-white disabled:opacity-40"
          >
            ×
          </button>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={AUDIO_ACCEPT}
          aria-label="Audio file"
          className="hidden"
          onChange={(event) => {
            void selectAudio(event.target.files?.[0]);
            event.target.value = "";
          }}
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            void selectAudio(event.dataTransfer.files[0]);
          }}
          className="flex min-h-[130px] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[16px] border-2 border-dashed border-[#3a3a50] bg-[#1e1e32] p-5 text-center transition-colors hover:border-[#a855f7] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <UploadIcon name="upload-new.svg" size={24} />
          <span className="max-w-full truncate text-sm font-semibold">
            {audio ? audio.name : "Drop your song here, or browse files"}
          </span>
          <span className="text-xs text-[#a7a5b2]">
            {audio
              ? `${formatBytes(audio.size)} • Click to change`
              : `MP3, WAV, M4A, AAC, OGG, FLAC or AIFF, max ${MAX_AUDIO_MB} MB`}
          </span>
        </button>

        <TrackDetailsFields
          details={details}
          disabled={uploading}
          onChange={setDetails}
          onError={setError}
        />

        {error && <ErrorBox error={error} />}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            disabled={uploading}
            onClick={onClose}
            className="cursor-pointer rounded-full border border-[#3a3a50] px-5 py-2.5 text-sm hover:bg-[#252538] disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!ready || uploading}
            onClick={upload}
            className={`${gradientButton} px-6 py-2.5`}
          >
            <UploadIcon name="upload-new.svg" size={16} />
            {progress === null ? "Upload" : progress < 100 ? `Uploading ${progress}%` : "Saving..."}
          </button>
        </div>
      </div>
    </div>
  );
}
