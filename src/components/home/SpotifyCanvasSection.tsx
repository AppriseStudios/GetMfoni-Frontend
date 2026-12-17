
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Music2,
  AudioLines,
  SkipBack,
  SkipForward,
  Heart,
  Play,
  Check,
  ArrowRight,
  X,
} from "lucide-react";

const features = [
  "Optimized for Spotify Canvas (9:16)",
  "Use cinematic, abstract or custom styles",
  "Seamless, looping visuals",
  "High-quality, platform-ready export",
  "Quick and easy to create",
  "Boosts engagement on Spotify",
];

export default function SpotifyCanvasSection() {
  const [showSample, setShowSample] = useState(false);

  return (
    <section
      id="spotify-canvas"
      className="w-full scroll-mt-28 bg-[#101015] px-4 pb-6 sm:px-6 lg:px-10"
    >
      <div
        className="
          mx-auto flex w-full max-w-[1280px]
          flex-col overflow-hidden rounded-2xl
          border border-[#30303d] bg-[#171720]
          lg:min-h-[370px] lg:flex-row
        "
      >
        {/* Spotify Preview */}

        <div
          className="
            relative flex h-[368px] w-full
            shrink-0 items-center justify-center
            overflow-hidden
            bg-[linear-gradient(134.47deg,#0d2a1a,#101015)]
            lg:h-auto lg:w-[30%] xl:w-[380px]
          "
        >
          {/* Music Icon */}

          <div
            className="
              absolute left-4 top-6 flex size-8
              items-center justify-center rounded-full
              bg-[#1db954]/30 text-[#1ed760]
              sm:left-6
            "
          >
            <Music2 size={16} />
          </div>

          {/* Phone Frame */}

          <div
            className="
              relative h-[280px] w-[158px]
              overflow-hidden rounded-2xl
              border-2 border-[#30303d] bg-black
              shadow-[0_20px_40px_rgba(0,0,0,0.35)]
            "
          >
            <img
              src="/images/services/spotify-canvas.png"
              alt="Spotify Canvas Midnight Drive"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Spotify Music Player */}

            <div
              className="
                absolute inset-x-0 bottom-0
                bg-gradient-to-t from-black
                via-black/80 to-transparent
                px-3 pb-3 pt-10
              "
            >
              <p className="text-xs font-semibold text-white">
                Midnight Drive
              </p>

              <p className="mt-1 text-xs text-[#a7a5b2]">
                Artist
              </p>

              {/* Progress Bar */}

              <div className="mt-3 h-[3px] w-full rounded-full bg-white/20">
                <div className="h-full w-1/3 rounded-full bg-[#1db954]" />
              </div>

              {/* Music Controls */}

              <div className="mt-3 flex items-center justify-between gap-2 text-white">
                <SkipBack size={13} fill="currentColor" />

                <button
                  type="button"
                  aria-label="Play Spotify Canvas sample"
                  onClick={() => setShowSample(true)}
                  className="
                    flex size-7 items-center
                    justify-center rounded-full
                    bg-[#1ed760] text-black
                    hover:scale-105
                  "
                >
                  <Play size={12} fill="currentColor" />
                </button>

                <SkipForward size={13} fill="currentColor" />

                <Heart size={13} />
              </div>
            </div>
          </div>

          {/* Waveform */}

          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#1db954] sm:right-6">
            <AudioLines size={30} />
          </div>

          {/* Format Information */}

          <div
            className="
              absolute bottom-3 left-3
              rounded-md border border-white/10
              bg-black/60 px-2.5 py-1.5
              text-[11px] leading-4 text-[#a7a5b2]
              sm:bottom-6 sm:left-6
            "
          >
            <p>Spotify Canvas</p>
            <p>(9:16 · Looping)</p>
          </div>
        </div>

        {/* Section Content */}

        <div
          className="
            flex min-w-0 flex-1 flex-col
            justify-center gap-6 p-5
            sm:p-8 xl:gap-[34px]
          "
        >
          <div className="flex items-start gap-3 sm:items-center">
            <div
              className="
                flex size-12 shrink-0 items-center
                justify-center rounded-full
                bg-gradient-to-br from-[#1db954]
                to-[#1ed760]
              "
            >
              {/* Spotify Logo */}

              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8C9 5.5 16 6 21 9"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M5 12C10 10 15.5 10.5 19 13"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M7 16C10.5 14.5 14 15 17 17"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div>
              <h2 className="text-xl font-bold leading-8 text-white sm:text-2xl">
                Spotify Canvas
              </h2>

              <p className="mt-0.5 text-sm leading-5 text-[#a7a5b2]">
                Create short, looping vertical videos
                (9:16) that add motion to your Spotify
                track and make your release stand out.
              </p>
            </div>
          </div>

          {/* Features */}

          <ul className="grid grid-cols-1 gap-x-8 gap-y-[10px] sm:grid-cols-2 xl:max-w-[640px]">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm leading-[19.25px] text-[#a7a5b2]"
              >
                <span
                  className="
                    mt-0.5 flex size-4 shrink-0
                    items-center justify-center
                    rounded-full text-white
                    bg-[linear-gradient(135deg,#783bdb,#e43dad)]
                  "
                >
                  <Check size={10} strokeWidth={3} />
                </span>

                {feature}
              </li>
            ))}
          </ul>

          {/* Buttons */}

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="
                inline-flex min-h-10 items-center
                justify-center gap-2 rounded-full
                bg-gradient-to-r from-[#783bdb]
                to-[#e43dad] px-5 py-2.5
                text-sm font-semibold text-white
                hover:opacity-90
              "
            >
              Create a Spotify Canvas
              <ArrowRight size={16} />
            </Link>

            <button
              type="button"
              onClick={() => setShowSample(true)}
              className="
                inline-flex min-h-[42px] items-center
                justify-center gap-2 rounded-full
                border border-[#30303d] px-5 py-2.5
                text-sm font-semibold text-white
                hover:bg-white/5
              "
            >
              <Play size={15} />
              Watch Sample
            </button>
          </div>
        </div>
      </div>

      {/* Sample Modal */}

      {showSample && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setShowSample(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Spotify Canvas sample"
            className="w-full max-w-md rounded-2xl border border-[#30303d] bg-[#171720] p-5"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setShowSample(false);
              }
            }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Spotify Canvas Sample
              </h3>

              <button
                autoFocus
                type="button"
                aria-label="Close sample"
                onClick={() => setShowSample(false)}
                className="text-[#a7a5b2] hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            <img
              src="/images/services/spotify-canvas.png"
              alt="Spotify Canvas sample"
              className="mx-auto max-h-[65dvh] w-auto max-w-full rounded-xl object-contain"
            />

            <p className="mt-4 text-center text-sm text-[#a7a5b2]">
              Sample video coming soon.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
