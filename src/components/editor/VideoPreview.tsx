"use client";

import { useEffect, useRef } from "react";

import { MediaPool, drawFrame, frameSize } from "./engine";
import type { EditorDraft } from "./editor.types";

interface VideoPreviewProps {
  draft: EditorDraft;
  currentTime: number;
  playing: boolean;
  /** 0 to 100: how loud the editor plays; not part of the exported video. */
  volume: number;
  onSeek: (time: number) => void;
}

/** The edit drawn with the same renderer as the export, so what you see is what you get. */
export default function VideoPreview({ draft, currentTime, playing, volume, onSeek }: VideoPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ draft, currentTime, playing, volume });
  const { width, height } = frameSize(draft.aspectRatio, 960);

  useEffect(() => {
    state.current = { draft, currentTime, playing, volume };
  });

  // Draw continuously: videos finish seeking and loading between renders.
  useEffect(() => {
    const pool = new MediaPool({ crossOrigin: false });
    let frame = 0;

    const tick = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      const now = state.current;
      if (canvas && ctx) {
        pool.sync(now.draft, now.currentTime, now.playing, now.volume);
        drawFrame(ctx, canvas.width, canvas.height, now.draft, now.currentTime, pool.source);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      pool.dispose();
    };
  }, []);

  const duration = draft.duration;
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const landscape = width >= height;

  return (
    <div className="flex min-h-[240px] flex-1 items-center justify-center px-3 pt-3 lg:min-h-[360px] lg:px-5 lg:pt-5">
      <div
        id="editor-video-preview"
        style={{ aspectRatio: `${width} / ${height}` }}
        className={`relative overflow-hidden rounded-xl bg-black ${
          landscape ? "w-full max-w-[min(100%,calc((100dvh-360px)*16/9))]" : "h-[min(60dvh,500px)] max-w-full"
        }`}
      >
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          aria-label="Video preview"
          className="absolute inset-0 h-full w-full"
        />

        {/* Progress Bar */}

        <div className="absolute bottom-0 left-0 h-[6px] w-full bg-[#2a2a45]">
          <div style={{ width: `${progress}%` }} className="h-full bg-gradient-to-r from-[#a855f7] to-[#ec4899]" />

          <input
            aria-label="Seek video"
            type="range"
            min={0}
            max={duration}
            step={0.1}
            value={currentTime}
            onChange={(e) => onSeek(Number(e.target.value))}
            className="absolute -top-2 left-0 h-5 w-full cursor-pointer opacity-0"
          />

          <span
            style={{ left: `${progress}%` }}
            className="pointer-events-none absolute top-1/2 size-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#101015] bg-white"
          />
        </div>
      </div>
    </div>
  );
}
