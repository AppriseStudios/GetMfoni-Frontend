"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Film, Loader2, X } from "lucide-react";

import { formatTime } from "./editor.data";
import { exportVideo, recordingFormat, type ExportQuality } from "./exporter";
import { frameSize } from "./engine";
import type { EditorDraft } from "./editor.types";

type Status =
  | { kind: "idle" }
  | { kind: "rendering"; seconds: number }
  | { kind: "done"; url: string; fileName: string; size: number }
  | { kind: "error"; message: string };

function fileNameFor(title: string, extension: string) {
  const base = title.replace(/[^\p{L}\p{N} _-]+/gu, "").trim().replace(/\s+/g, "-") || "video";
  return `${base}.${extension}`;
}

/** Renders the edit to a video file and offers it for download. */
export default function ExportDialog({ draft, onClose }: { draft: EditorDraft; onClose: () => void }) {
  const [quality, setQuality] = useState<ExportQuality>("1080p");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const abort = useRef<AbortController | null>(null);
  const format = recordingFormat();

  // Stop a running export and free the file when the dialog closes.
  useEffect(
    () => () => {
      abort.current?.abort();
    },
    [],
  );
  const doneUrl = status.kind === "done" ? status.url : null;
  useEffect(() => {
    if (!doneUrl) return;
    return () => URL.revokeObjectURL(doneUrl);
  }, [doneUrl]);

  const start = async () => {
    const controller = new AbortController();
    abort.current = controller;
    setStatus({ kind: "rendering", seconds: 0 });
    try {
      const result = await exportVideo(
        draft,
        quality,
        (seconds) => setStatus({ kind: "rendering", seconds }),
        controller.signal,
      );
      setStatus({
        kind: "done",
        url: URL.createObjectURL(result.blob),
        fileName: fileNameFor(draft.title, result.extension),
        size: result.blob.size,
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setStatus({ kind: "idle" });
      } else {
        setStatus({
          kind: "error",
          message: error instanceof Error ? error.message : "The export failed. Please try again.",
        });
      }
    } finally {
      abort.current = null;
    }
  };

  const rendering = status.kind === "rendering";
  const percent = rendering ? Math.min(100, Math.round((status.seconds / draft.duration) * 100)) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-title"
        className="relative w-full max-w-md rounded-2xl border border-[#2a2a45] bg-[#1e1e32] p-6 text-center"
      >
        <button
          aria-label="Close export"
          onClick={onClose}
          className="absolute right-4 top-4 text-[#a7a5b2] hover:text-white"
        >
          <X size={20} />
        </button>

        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-[#a855f7] to-[#ec4899]">
          <Film size={25} />
        </div>

        <h2 id="export-title" className="text-xl font-bold">
          Export video
        </h2>

        {!format ? (
          <p className="mt-3 text-sm leading-6 text-[#a7a5b2]">
            This browser cannot record video. Please use a recent Chrome, Edge, Firefox or Safari.
          </p>
        ) : status.kind === "done" ? (
          <>
            <p className="mt-3 text-sm leading-6 text-[#a7a5b2]">
              Your video is ready: {(status.size / 1024 ** 2).toFixed(1)} MB.
            </p>
            <a
              href={status.url}
              download={status.fileName}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#a855f7] to-[#ec4899] py-3 text-sm font-semibold"
            >
              <Download size={16} />
              Download {status.fileName}
            </a>
            <button
              type="button"
              onClick={() => setStatus({ kind: "idle" })}
              className="mt-3 text-xs text-[#a7a5b2] underline hover:text-white"
            >
              Export again
            </button>
          </>
        ) : rendering ? (
          <>
            <p className="mt-3 text-sm leading-6 text-[#a7a5b2]">
              Making your video: {formatTime(status.seconds)} of {formatTime(draft.duration)}. Keep this tab
              open and in front; it pauses if you switch away.
            </p>
            <div
              role="progressbar"
              aria-label="Export progress"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[#2a2a45]"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#a855f7] to-[#ec4899] transition-[width]"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[#a7a5b2]">{percent}%</p>
            <button
              type="button"
              onClick={() => abort.current?.abort()}
              className="mt-5 w-full rounded-full border border-[#2a2a45] py-2.5 text-sm font-semibold hover:border-[#ec4899]"
            >
              Stop
            </button>
          </>
        ) : (
          <>
            <p className="mt-3 text-sm leading-6 text-[#a7a5b2]">
              The video is made in this browser and takes as long as it plays ({formatTime(draft.duration)}).
              It is saved as {format.extension.toUpperCase()}.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {(["720p", "1080p"] as ExportQuality[]).map((option) => {
                const size = frameSize(draft.aspectRatio, option === "1080p" ? 1920 : 1280);
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={quality === option}
                    onClick={() => setQuality(option)}
                    className={`rounded-xl border-2 p-3 text-sm ${
                      quality === option ? "border-[#a855f7]" : "border-[#2a2a45] hover:border-[#783bdb]"
                    }`}
                  >
                    <span className="block font-semibold">{option}</span>
                    <span className="block text-xs text-[#a7a5b2]">
                      {size.width} × {size.height}
                    </span>
                  </button>
                );
              })}
            </div>
            {status.kind === "error" && (
              <p role="alert" className="mt-4 rounded-xl border border-[#ec4899]/40 bg-[#ec4899]/10 p-3 text-xs leading-5">
                {status.message}
              </p>
            )}
            <button
              type="button"
              onClick={start}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#a855f7] to-[#ec4899] py-3 text-sm font-semibold"
            >
              {rendering && <Loader2 size={16} className="animate-spin" />}
              Start export
            </button>
          </>
        )}
      </div>
    </div>
  );
}
