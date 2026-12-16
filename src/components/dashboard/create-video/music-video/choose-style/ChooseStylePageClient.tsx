"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import WizardFooter from "@/components/dashboard/create-video/music-video/WizardFooter";
import WizardHeader from "@/components/dashboard/create-video/music-video/WizardHeader";
import VideoStyleCard from "@/components/dashboard/create-video/music-video/choose-style/VideoStyleCard";
import TrackGate from "@/components/dashboard/track/TrackGate";
import { ErrorBox, LoadingBox } from "@/components/ui/Feedback";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import type { Track } from "@/types";

const BASE_ROUTE = "/dashboard/create-video/music-video";

function StylePicker({ track, initialStyleId }: { track: Track; initialStyleId: number | null }) {
  const router = useRouter();
  const styles = useApi("styles", api.styles);
  const trailers = useApi(
    `trailers:${track.id}`,
    () => api.trailers(track.id),
    (set) =>
      set.outputs.length > 0 && set.outputs.every((output) => output.video_url) ? null : 8000,
  );
  const [selected, setSelected] = useState<number | null>(initialStyleId);

  return (
    <>
      <div className="flex w-full min-w-0 flex-1 flex-col gap-4">
        {/* The styles still work without trailers, so a trailer problem is not a dead end. */}
        {trailers.error !== undefined && !trailers.data && (
          <ErrorBox error={trailers.error} onRetry={trailers.reload} />
        )}

        {styles.data ? (
          styles.data.length > 0 ? (
            <div className="grid w-full grid-cols-1 items-stretch gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3">
              {styles.data.map((style) => (
                <VideoStyleCard
                  key={style.id}
                  style={style}
                  trailerUrl={
                    trailers.data?.outputs.find(
                      (output) => output.style_id === style.id && output.video_url,
                    )?.video_url ?? null
                  }
                  trailerPending={trailers.data !== undefined || trailers.loading}
                  isSelected={selected === style.id}
                  onSelect={setSelected}
                />
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-[#a7a5b2]">
              No styles are available right now. Please check back later.
            </p>
          )
        ) : styles.error ? (
          <ErrorBox error={styles.error} onRetry={styles.reload} />
        ) : (
          <LoadingBox label="Loading styles..." />
        )}
      </div>

      <WizardFooter
        continueLabel="Continue to Preview"
        disabled={selected === null}
        onBack={() => router.push(`${BASE_ROUTE}?audioId=${encodeURIComponent(track.id)}`)}
        onContinue={() =>
          router.push(
            `${BASE_ROUTE}/preview?trackId=${encodeURIComponent(track.id)}&styleId=${selected}`,
          )
        }
      />
    </>
  );
}

export default function ChooseStylePage({
  trackId,
  styleId,
}: {
  trackId: string;
  styleId: number | null;
}) {
  return (
    <main className="flex min-h-[calc(100dvh-71px)] w-full min-w-0 flex-col gap-6 bg-[#12121f] px-4 py-6 text-white sm:px-6 xl:px-8">
      <WizardHeader
        step={2}
        title="Choose Video Style"
        description="Watch a short trailer of your song in each style, then pick your favourite."
      />
      <TrackGate trackId={trackId}>
        {(track) => <StylePicker track={track} initialStyleId={styleId} />}
      </TrackGate>
    </main>
  );
}
