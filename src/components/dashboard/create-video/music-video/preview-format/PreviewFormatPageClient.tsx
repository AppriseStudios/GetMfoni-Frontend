"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import WizardFooter from "@/components/dashboard/create-video/music-video/WizardFooter";
import WizardHeader from "@/components/dashboard/create-video/music-video/WizardHeader";
import TrackGate from "@/components/dashboard/track/TrackGate";
import { ErrorBox, LoadingBox } from "@/components/ui/Feedback";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage } from "@/lib/api";
import { formatMoney, formatRatio } from "@/lib/format";
import type { Style, Track } from "@/types";

const BASE_ROUTE = "/dashboard/create-video/music-video";

const FORMATS: Record<string, { name: string; use: string }> = {
  "16x9": { name: "Landscape", use: "YouTube, websites, TV" },
  "9x16": { name: "Vertical", use: "Reels, TikTok, Shorts" },
  "1x1": { name: "Square", use: "Instagram and Facebook feeds" },
};

function PreviewPicker({ track, style }: { track: Track; style: Style }) {
  const router = useRouter();
  const price = useApi("price", api.price);
  const previews = useApi(
    `previews:${track.id}:${style.id}`,
    () => api.previews(track.id, style.id),
    (set) =>
      set.outputs.length > 0 && set.outputs.every((output) => output.video_url) ? null : 8000,
  );
  const [variantId, setVariantId] = useState(style.variants[0]?.id ?? null);
  const [ordering, setOrdering] = useState(false);
  const [error, setError] = useState("");

  const variant = style.variants.find((item) => item.id === variantId);
  const output = previews.data?.outputs.find((item) => item.variant_id === variantId);
  const progress = Math.min(100, Math.round(output?.progress ?? 0));

  const handleOrder = async () => {
    if (variantId === null) return;
    setOrdering(true);
    setError("");
    try {
      const { order, checkout_url } = await api.createOrder(track.id, style.id, variantId);
      if (checkout_url) {
        window.location.assign(checkout_url);
      } else {
        router.push(`/dashboard/projects/${order.id}`);
      }
    } catch (err) {
      setError(errorMessage(err));
      setOrdering(false);
    }
  };

  return (
    <>
      <div className="grid w-full min-w-0 flex-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="relative flex h-[min(60dvh,560px)] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#2a2a45] bg-black">
            {output?.video_url ? (
              <video
                key={output.video_url}
                src={output.video_url}
                controls
                playsInline
                preload="metadata"
                className="size-full object-contain"
              />
            ) : (
              <>
                {variant?.preview && (
                  <video
                    key={variant.preview}
                    src={variant.preview}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="size-full object-contain opacity-40"
                  />
                )}
                {!previews.error && (
                  <div
                    role="status"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center"
                  >
                    <Loader2 size={32} className="animate-spin text-[#c084fc]" />
                    <p className="text-sm font-semibold">
                      Making your full preview{progress > 0 ? ` (${progress}%)` : "..."}
                    </p>
                    <p className="max-w-sm text-xs leading-5 text-[#d4d2dd]">
                      It runs the whole length of your song, so it can take a few minutes.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
          {previews.error !== undefined && (
            <ErrorBox error={previews.error} onRetry={previews.reload} />
          )}
        </div>

        <aside className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold">Choose a format</h2>
          <div className="flex flex-col gap-3">
            {style.variants.map((item) => {
              const format = FORMATS[item.aspect_ratio];
              const isSelected = item.id === variantId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setVariantId(item.id)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-[12px] border-2 bg-[#1e1e32] px-4 py-3 text-left transition-colors ${
                    isSelected ? "border-[#a855f7]" : "border-[#2a2a45] hover:border-[#783bdb]"
                  }`}
                >
                  <span>
                    <span className="block text-sm font-semibold">{format?.name ?? item.title}</span>
                    {format && <span className="block text-xs text-[#a7a5b2]">{format.use}</span>}
                  </span>
                  <span className="text-sm text-[#c084fc]">{formatRatio(item.aspect_ratio)}</span>
                </button>
              );
            })}
          </div>

          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-[12px] border border-[#2a2a45] bg-[#16162a] p-4 text-sm">
            <dt className="text-[#a7a5b2]">Song</dt>
            <dd className="truncate text-right font-medium">{track.name}</dd>
            <dt className="text-[#a7a5b2]">Style</dt>
            <dd className="truncate text-right font-medium">{style.title}</dd>
            <dt className="text-[#a7a5b2]">Price</dt>
            <dd className="text-right text-base font-bold">
              {price.data ? formatMoney(price.data) : "..."}
            </dd>
          </dl>
          {error && <ErrorBox error={error} />}

          {price.data?.test_mode && variantId !== null && (
            <div className="flex flex-col gap-2 rounded-[12px] border border-[#eab308]/30 bg-[#eab308]/10 p-4">
              <button
                type="button"
                disabled={!output?.video_url}
                onClick={() =>
                  router.push(
                    `/editor?trackId=${encodeURIComponent(track.id)}&styleId=${style.id}&variantId=${variantId}`,
                  )
                }
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#eab308]/50 px-5 py-2.5 text-sm font-semibold text-[#fde68a] transition-colors hover:border-[#eab308] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Skip payment and edit
              </button>
              <p className="text-xs leading-5 text-[#fde68a]">
                Test mode only. Opens this preview in the editor. No order is placed and no HD
                video is made.
              </p>
            </div>
          )}
        </aside>
      </div>

      <WizardFooter
        continueLabel={ordering ? "Creating your order..." : "Continue to Payment"}
        disabled={variantId === null || ordering}
        onBack={() =>
          router.push(
            `${BASE_ROUTE}/choose-style?trackId=${encodeURIComponent(track.id)}&styleId=${style.id}`,
          )
        }
        onContinue={handleOrder}
      />
    </>
  );
}

function StyleLoader({ track, styleId }: { track: Track; styleId: number }) {
  const styles = useApi("styles", api.styles);
  const style = styles.data?.find((item) => item.id === styleId);

  if (style) return <PreviewPicker track={track} style={style} />;
  if (styles.data) return <ErrorBox error="This style is no longer available. Please go back and choose another." />;
  if (styles.error) return <ErrorBox error={styles.error} onRetry={styles.reload} />;
  return <LoadingBox label="Loading your preview..." />;
}

export default function PreviewFormatPage({
  trackId,
  styleId,
}: {
  trackId: string;
  styleId: number;
}) {
  return (
    <main className="flex min-h-[calc(100dvh-71px)] w-full min-w-0 flex-col gap-6 bg-[#12121f] px-4 py-6 text-white sm:px-6 xl:px-8">
      <WizardHeader
        step={3}
        title="Preview & Choose Format"
        description="Watch your full video in each format. You only pay for the one you want in HD."
      />
      <TrackGate trackId={trackId}>
        {(track) => <StyleLoader track={track} styleId={styleId} />}
      </TrackGate>
    </main>
  );
}
