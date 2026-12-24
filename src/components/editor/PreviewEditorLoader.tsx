"use client";

import { useEffect, useState, type ReactNode } from "react";

import RequireAuth from "@/components/auth/shared/RequireAuth";
import TrackGate from "@/components/dashboard/track/TrackGate";
import { ErrorBox, LoadingBox } from "@/components/ui/Feedback";
import { useApi } from "@/hooks/useApi";
import { api, mediaUrl } from "@/lib/api";
import { formatRatio } from "@/lib/format";
import type { Track } from "@/types";

import VideoEditor from "./VideoEditor";
import type { AspectRatio } from "./editor.types";

const RATIOS: AspectRatio[] = ["16:9", "9:16", "1:1", "4:5"];

/** A video's or song's length in seconds, read from its metadata; null until known. */
function useMediaDuration(url: string | undefined, kind: "video" | "audio") {
  const [duration, setDuration] = useState<{ url: string; seconds: number | null } | null>(null);

  useEffect(() => {
    if (!url) return;
    const video = document.createElement(kind);
    video.preload = "metadata";
    video.onloadedmetadata = () =>
      setDuration({ url, seconds: Number.isFinite(video.duration) ? video.duration : null });
    video.onerror = () => setDuration({ url, seconds: null });
    video.src = url;
    return () => {
      video.onloadedmetadata = null;
      video.onerror = null;
      video.removeAttribute("src");
      video.load();
    };
  }, [url, kind]);

  return duration?.url === url ? duration : null;
}

function PreviewEditor({ track, styleId, variantId }: { track: Track; styleId: number; variantId: number }) {
  const styles = useApi("styles", api.styles);
  const previews = useApi(
    `previews:${track.id}:${styleId}`,
    () => api.previews(track.id, styleId),
    (set) => (set.outputs.find((o) => o.variant_id === variantId)?.video_url ? null : 8000),
  );

  const style = styles.data?.find((item) => item.id === styleId);
  const variant = style?.variants.find((item) => item.id === variantId);
  const output = previews.data?.outputs.find((item) => item.variant_id === variantId);
  const videoUrl = output?.video_url ?? undefined;
  const duration = useMediaDuration(videoUrl, "video");
  // The song plays on its own lane; without it, the video keeps its own sound.
  const songUrl = track.audio_url ? mediaUrl(track.audio_url) : undefined;
  const song = useMediaDuration(songUrl, "audio");

  const error = styles.error ?? previews.error;
  if (error !== undefined) {
    return <ErrorBox error={error} onRetry={styles.error ? styles.reload : previews.reload} />;
  }
  if (styles.data && !variant) {
    return <ErrorBox error="This style or format is no longer available. Please go back and choose another." />;
  }
  if (!videoUrl) return <LoadingBox label="Waiting for your preview video..." />;
  if (!duration || (songUrl && !song)) return <LoadingBox label="Opening the editor..." />;
  if (!duration.seconds) return <ErrorBox error="The preview video could not be opened. Please try again." />;

  const ratio = formatRatio(output?.aspect_ratio ?? variant?.aspect_ratio ?? "16x9") as AspectRatio;

  return (
    <VideoEditor
      source={{
        key: `${track.id}:${styleId}:${variantId}`,
        title: `${track.name} (${style?.title ?? "Music video"})`,
        videoUrl,
        image: track.artwork_url ? mediaUrl(track.artwork_url) : "",
        aspectRatio: RATIOS.includes(ratio) ? ratio : "16:9",
        duration: duration.seconds,
        music: songUrl && song?.seconds
          ? { name: track.name, url: songUrl, duration: song.seconds }
          : undefined,
      }}
    />
  );
}

/** Opens the editor on a Rotor style preview, for one track, style and format. */
export default function PreviewEditorLoader({
  trackId,
  styleId,
  variantId,
}: {
  trackId: string;
  styleId: number;
  variantId: number;
}) {
  return (
    <RequireAuth>
      <PreviewEditorShell>
        <TrackGate trackId={trackId}>
          {(track) => <PreviewEditor track={track} styleId={styleId} variantId={variantId} />}
        </TrackGate>
      </PreviewEditorShell>
    </RequireAuth>
  );
}

/** Dark page around the loading and error states; the editor itself fills the screen. */
function PreviewEditorShell({ children }: { children: ReactNode }) {
  return <div className="min-h-dvh bg-[#12121f] text-white">{children}</div>;
}
