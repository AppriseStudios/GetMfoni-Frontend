"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";

import ArtworkPicker from "@/components/dashboard/track/ArtworkPicker";
import { gradientButton } from "@/components/dashboard/create-video/music-video/music-video.data";
import { ErrorBox, LoadingBox } from "@/components/ui/Feedback";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage } from "@/lib/api";
import type { Track } from "@/types";

const panel =
  "flex w-full flex-col items-center gap-4 rounded-2xl border border-[#2a2a45] bg-[#1e1e32] px-6 py-10 text-center";

/**
 * Renders `children` once the track can be used for videos, and otherwise helps
 * the user get it there: wait for the import, add missing artwork, or retry.
 */
export default function TrackGate({
  trackId,
  children,
}: {
  trackId: string;
  children: (track: Track) => ReactNode;
}) {
  const { data: track, error, reload } = useApi(
    `track:${trackId}`,
    () => api.track(trackId),
    (value) => (value.status === "processing" && value.artwork_url ? 4000 : null),
  );
  const [artwork, setArtwork] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true);
    setProblem("");
    try {
      await action();
      reload();
    } catch (err) {
      setProblem(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (!track) {
    return error ? (
      <div className="flex flex-col gap-4">
        <ErrorBox error={error} onRetry={reload} />
        <Link href="/dashboard/create-video/music-video" className="text-sm text-[#c084fc] hover:text-white">
          Choose another track
        </Link>
      </div>
    ) : (
      <LoadingBox label="Loading your track..." />
    );
  }

  if (!track.artwork_url) {
    return (
      <div className={panel}>
        <h2 className="text-lg font-semibold">Add cover art for {track.name}</h2>
        <p className="max-w-md text-sm text-[#a7a5b2]">
          Every video uses your cover art, so this track needs one before we can make videos from it.
        </p>
        <ArtworkPicker file={artwork} disabled={busy} onSelect={setArtwork} onError={setProblem} />
        <button
          type="button"
          disabled={!artwork || busy}
          onClick={() => artwork && run(() => api.setArtwork(track.id, artwork))}
          className={`${gradientButton} px-6 py-2.5`}
        >
          {busy ? "Uploading..." : "Save cover art"}
        </button>
        {problem && <ErrorBox error={problem} />}
      </div>
    );
  }

  if (track.status === "failed") {
    return (
      <div className={panel}>
        <h2 className="text-lg font-semibold">We could not import {track.name}</h2>
        <p className="max-w-md break-words text-sm text-[#a7a5b2]">
          {track.error || "The import did not finish."}
        </p>
        <button
          type="button"
          disabled={busy}
          onClick={() => run(() => api.retryTrack(track.id))}
          className={`${gradientButton} px-6 py-2.5`}
        >
          {busy ? "Retrying..." : "Try again"}
        </button>
        {problem && <ErrorBox error={problem} />}
      </div>
    );
  }

  if (track.status === "processing") {
    return (
      <div className={panel}>
        <LoadingBox label={`Analysing ${track.name}. This usually takes about a minute.`} />
        <p className="text-xs text-[#a7a5b2]">
          You can leave this page. The track is saved in your projects.
        </p>
      </div>
    );
  }

  return children(track);
}
