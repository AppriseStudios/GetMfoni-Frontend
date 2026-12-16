"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Download, Loader2 } from "lucide-react";

import VideoStepper from "@/components/dashboard/create-video/music-video/VideoStepper";
import {
  PLACEHOLDER_IMAGE,
  createVideoHref,
  getProjectStatus,
  primaryButton,
} from "@/components/dashboard/projects/projects.data";
import { ErrorBox, LoadingBox } from "@/components/ui/Feedback";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage, mediaUrl } from "@/lib/api";
import { formatMoney, formatRatio } from "@/lib/format";
import type { Order } from "@/types";

const secondaryButton =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#2a2a45] px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[#a855f7] disabled:cursor-not-allowed disabled:opacity-50";

/** Stripe sends the user back before its own confirmation reaches our server. */
const CONFIRM_TIMEOUT_MS = 60_000;

function nextPoll(order: Order, confirming: boolean) {
  if (order.status === "pending_payment") return confirming ? 3000 : null;
  if (order.status === "paid" || order.status === "rendering") return 8000;
  return null;
}

function PaymentPanel({ order, onPaid }: { order: Order; onPaid: () => void }) {
  const router = useRouter();
  const price = useApi("price", api.price);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const testMode = price.data?.test_mode ?? false;

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  const pay = () =>
    run(async () => {
      if (testMode) {
        await api.devPay(order.id);
        onPaid();
        return;
      }
      const { checkout_url } = await api.checkout(order.id);
      if (!checkout_url) throw new Error("The payment page is not available right now.");
      window.location.assign(checkout_url);
    });

  const cancel = () =>
    run(async () => {
      await api.deleteOrder(order.id);
      router.push("/dashboard/projects");
    });

  return (
    <>
      <p className="text-sm leading-6 text-[#a7a5b2]">
        We start making your HD video as soon as you have paid.
      </p>
      {testMode && (
        <p className="rounded-xl border border-[#eab308]/30 bg-[#eab308]/10 p-3 text-xs leading-5 text-[#fde68a]">
          Test mode: no money is taken, but this starts a real HD render and may use a Rotor credit.
        </p>
      )}
      <button type="button" disabled={busy || !price.data} onClick={pay} className={primaryButton}>
        {busy ? "Please wait..." : `${testMode ? "Test payment" : "Pay"} ${formatMoney(order)}`}
      </button>
      <button type="button" disabled={busy} onClick={cancel} className={secondaryButton}>
        Cancel order
      </button>
      {price.error !== undefined && <ErrorBox error={price.error} onRetry={price.reload} />}
      {error && <ErrorBox error={error} />}
    </>
  );
}

function DownloadPanel({ order }: { order: Order }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Links expire, so ask for a new one on every click.
  const download = async () => {
    setBusy(true);
    setError("");
    try {
      const { url } = await api.videoUrl(order.id);
      window.location.assign(url);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <p className="text-sm leading-6 text-[#a7a5b2]">Your HD video is ready.</p>
      <button type="button" disabled={busy} onClick={download} className={primaryButton}>
        <Download size={16} />
        {busy ? "Getting your video..." : "Download video"}
      </button>
      {order.artwork_url && (
        <Link href={createVideoHref(order.track_id)} className={secondaryButton}>
          Make another video
        </Link>
      )}
      {error && <ErrorBox error={error} />}
    </>
  );
}

function RenderPanel({ order }: { order: Order }) {
  return (
    <>
      <p className="text-sm leading-6 text-[#a7a5b2]">
        {order.status === "paid" && order.error
          ? "Your payment is safe, but the video has not started yet. We keep trying automatically."
          : "We are making your HD video. You can leave this page and come back later."}
      </p>
      <div>
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-[#a7a5b2]">Progress</span>
          <span className="text-[#c084fc]">{order.progress}%</span>
        </div>
        <div
          role="progressbar"
          aria-label="Rendering progress"
          aria-valuenow={order.progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 w-full overflow-hidden rounded-full bg-[#2a2a45]"
        >
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#a855f7,#ec4899)] transition-[width]"
            style={{ width: `${order.progress}%` }}
          />
        </div>
      </div>
    </>
  );
}

function Player({ order }: { order: Order }) {
  const completed = order.status === "completed";
  const video = useApi(completed ? `video:${order.id}` : null, () => api.videoUrl(order.id));
  const image = order.artwork_url ? mediaUrl(order.artwork_url) : PLACEHOLDER_IMAGE;

  return (
    <div className="relative flex h-[min(60dvh,560px)] items-center justify-center overflow-hidden rounded-xl bg-black">
      {video.data ? (
        <video src={video.data.url} controls playsInline preload="metadata" className="size-full object-contain" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={`${order.track_name} cover art`} className="size-full object-contain" />
      )}
    </div>
  );
}

export default function ProjectDetails({
  orderId,
  returnedFromPayment,
}: {
  orderId: string;
  returnedFromPayment: boolean;
}) {
  const [confirming, setConfirming] = useState(returnedFromPayment);
  const { data: order, error, reload } = useApi(
    `order:${orderId}`,
    () => api.order(orderId),
    (value) => nextPoll(value, confirming),
  );

  useEffect(() => {
    if (!returnedFromPayment) return;
    const timer = setTimeout(() => setConfirming(false), CONFIRM_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [returnedFromPayment]);

  let panel: ReactNode = null;
  if (order?.status === "pending_payment") {
    panel = confirming ? (
      <p role="status" className="flex items-center gap-3 text-sm text-[#a7a5b2]">
        <Loader2 size={18} className="shrink-0 animate-spin text-[#a855f7]" />
        Confirming your payment...
      </p>
    ) : (
      <PaymentPanel order={order} onPaid={reload} />
    );
  } else if (order?.status === "paid" || order?.status === "rendering") {
    panel = <RenderPanel order={order} />;
  } else if (order?.status === "completed") {
    panel = <DownloadPanel order={order} />;
  } else if (order) {
    panel = (
      <>
        <p className="text-sm leading-6 text-[#a7a5b2]">
          {order.status === "cancelled"
            ? "This order was cancelled."
            : "This video could not be made. Please contact support."}
        </p>
        {order.artwork_url && (
          <Link href={createVideoHref(order.track_id)} className={primaryButton}>
            Create a new video
          </Link>
        )}
      </>
    );
  }

  return (
    <main className="flex min-h-[calc(100dvh-72px)] flex-col gap-6 bg-[#12121f] px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <Link
          href="/dashboard/projects"
          className="w-fit text-sm text-[#a7a5b2] transition-colors hover:text-white"
        >
          ← Back to Projects
        </Link>
        <VideoStepper currentStep={4} />
      </div>

      {order ? (
        <section className="grid gap-6 rounded-2xl border border-[#2a2a45] bg-[#1e1e32] p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Player order={order} />

          <div className="flex min-w-0 flex-col justify-center gap-4">
            <div>
              <p className="truncate text-sm text-[#a7a5b2]">{order.artist_name || "Music Video"}</p>
              <h1 className="mt-1 break-words text-2xl font-bold">{order.track_name}</h1>
            </div>
            <dl className="grid grid-cols-2 gap-3 rounded-xl border border-[#2a2a45] bg-[#16162a] p-4 text-sm">
              <dt className="text-[#a7a5b2]">Status</dt>
              <dd className="text-right font-medium">
                {order.status === "cancelled"
                  ? "Cancelled"
                  : getProjectStatus({ status: order.status, progress: order.progress })}
              </dd>
              <dt className="text-[#a7a5b2]">Style</dt>
              <dd className="text-right font-medium">{order.style_title}</dd>
              <dt className="text-[#a7a5b2]">Format</dt>
              <dd className="text-right font-medium">{formatRatio(order.aspect_ratio)}</dd>
              <dt className="text-[#a7a5b2]">Price</dt>
              <dd className="text-right font-medium">{formatMoney(order)}</dd>
            </dl>
            {panel}
          </div>
        </section>
      ) : error ? (
        <ErrorBox error={error} onRetry={reload} />
      ) : (
        <LoadingBox label="Loading your project..." />
      )}
    </main>
  );
}
