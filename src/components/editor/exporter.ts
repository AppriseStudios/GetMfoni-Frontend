/**
 * Turns the edit into a video file, in the browser: the timeline is played
 * through drawFrame onto a canvas, all sounds are mixed, and both are recorded.
 * It runs in real time, so a 3-minute edit takes about 3 minutes.
 */

import { MediaPool, drawFrame, frameSize } from "./engine";
import type { EditorDraft } from "./editor.types";

export type ExportQuality = "720p" | "1080p";

export interface ExportResult {
  blob: Blob;
  /** "mp4" or "webm", for the file name. */
  extension: string;
}

const FPS = 30;

/** The best format this browser can record: MP4 where it can, otherwise WebM. */
export function recordingFormat() {
  if (typeof MediaRecorder === "undefined") return null;
  const candidates = [
    "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
    "video/mp4",
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm",
  ];
  const mimeType = candidates.find((type) => MediaRecorder.isTypeSupported(type));
  return mimeType ? { mimeType, extension: mimeType.startsWith("video/mp4") ? "mp4" : "webm" } : null;
}

export async function exportVideo(
  draft: EditorDraft,
  quality: ExportQuality,
  onProgress: (seconds: number) => void,
  signal: AbortSignal,
): Promise<ExportResult> {
  const format = recordingFormat();
  if (!format) throw new Error("This browser cannot record video. Please use a recent Chrome, Edge, Firefox or Safari.");

  const { width, height } = frameSize(draft.aspectRatio, quality === "1080p" ? 1920 : 1280);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser cannot draw the video.");

  const pool = new MediaPool({ crossOrigin: true });
  const audioContext = new AudioContext();
  const cleanups: (() => void)[] = [];

  try {
    // Load everything first, so the recording does not start with gaps.
    pool.sync(draft, 0, false, null);
    await pool.whenLoaded(draft, 60_000);
    if (signal.aborted) throw abortError();

    // Mix: every sound at its own volume. Without sounds, the videos' own sound.
    const mix = audioContext.createMediaStreamDestination();
    const sounds = pool.soundElements();
    if (sounds.length) {
      for (const [id, element] of sounds) {
        const sound = draft.audio?.find((item) => item.id === id);
        const gain = audioContext.createGain();
        gain.gain.value = (sound?.volume ?? 100) / 100;
        audioContext.createMediaElementSource(element).connect(gain).connect(mix);
      }
    } else {
      for (const video of pool.allVideos()) {
        audioContext.createMediaElementSource(video).connect(mix);
      }
    }
    await audioContext.resume();

    // Wait for the first frame's pictures to be at the right place.
    pool.sync(draft, 0, false, null);
    await waitUntil(() => drawFrame(ctx, width, height, draft, 0, pool.source), 15_000);

    const stream = new MediaStream([...canvas.captureStream(FPS).getVideoTracks(), ...mix.stream.getAudioTracks()]);
    cleanups.push(() => stream.getTracks().forEach((track) => track.stop()));

    const recorder = new MediaRecorder(stream, {
      mimeType: format.mimeType,
      videoBitsPerSecond: quality === "1080p" ? 8_000_000 : 5_000_000,
      audioBitsPerSecond: 192_000,
    });
    const chunks: Blob[] = [];
    recorder.ondataavailable = (event) => {
      if (event.data.size) chunks.push(event.data);
    };
    const stopped = new Promise<void>((resolve) => (recorder.onstop = () => resolve()));

    await new Promise<void>((resolve, reject) => {
      let started = 0;
      let hiddenAt = 0;
      let frame = 0;

      const finish = (error?: Error) => {
        cancelAnimationFrame(frame);
        document.removeEventListener("visibilitychange", onVisibility);
        signal.removeEventListener("abort", onAbort);
        pool.pauseAll();
        if (recorder.state !== "inactive") recorder.stop();
        if (error) reject(error);
        else resolve();
      };

      // A hidden tab barely draws, so the recording pauses until it is back.
      const onVisibility = () => {
        if (document.hidden) {
          hiddenAt = performance.now();
          pool.pauseAll();
          if (recorder.state === "recording") recorder.pause();
        } else if (hiddenAt) {
          started += performance.now() - hiddenAt;
          hiddenAt = 0;
          if (recorder.state === "paused") recorder.resume();
          frame = requestAnimationFrame(tick);
        }
      };
      const onAbort = () => finish(abortError());

      const tick = () => {
        if (hiddenAt) return;
        const t = Math.min(draft.duration, (performance.now() - started) / 1000);
        pool.sync(draft, t, true, null);
        drawFrame(ctx, width, height, draft, t, pool.source);
        onProgress(t);
        if (t >= draft.duration) {
          finish();
          return;
        }
        frame = requestAnimationFrame(tick);
      };

      document.addEventListener("visibilitychange", onVisibility);
      signal.addEventListener("abort", onAbort);
      recorder.start(1000);
      started = performance.now();
      frame = requestAnimationFrame(tick);
    });

    await stopped;
    return { blob: new Blob(chunks, { type: format.mimeType.split(";")[0] }), extension: format.extension };
  } finally {
    cleanups.forEach((cleanup) => cleanup());
    pool.dispose();
    void audioContext.close();
  }
}

function abortError() {
  return new DOMException("The export was stopped.", "AbortError");
}

function waitUntil(check: () => boolean, timeoutMs: number) {
  return new Promise<void>((resolve, reject) => {
    const until = performance.now() + timeoutMs;
    const poll = () => {
      if (check()) resolve();
      else if (performance.now() > until) reject(new Error("The video could not be prepared. Please try again."));
      else setTimeout(poll, 50);
    };
    poll();
  });
}
