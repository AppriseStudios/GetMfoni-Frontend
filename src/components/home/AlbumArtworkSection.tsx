
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Disc3,
  Play,
  Check,
  ArrowRight,
  X,
} from "lucide-react";

const features = [
  "Turn static artwork into a motion video",
  "Keep your artwork's original look and feel",
  "Various animation styles and effects",
  "Multiple aspect ratios for different platforms",
  "High-quality, platform-ready output",
  "Great for social media and pre-release teasers",
];

export default function AlbumArtworkSection() {
  const [showSample, setShowSample] = useState(false);

  return (
    <section
      id="album-artwork"
      className="w-full scroll-mt-28 bg-[#101015] px-4 pb-12 sm:px-6 lg:px-10"
    >
      <div
        className="
          mx-auto flex w-full max-w-[1280px]
          flex-col overflow-hidden rounded-2xl
          border border-[#30303d] bg-[#171720]
          lg:min-h-[370px] lg:flex-row
        "
      >
        {/* Album Artwork Preview */}

        <div
          className="
            relative h-[300px] w-full shrink-0
            overflow-hidden sm:h-[368px]
            lg:h-auto lg:w-[30%] xl:w-[380px]
          "
        >
          <img
            src="/images/services/album-artwork.png"
            alt="Midnight Drive album artwork"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Artwork Text Overlay */}

          <div
            className="
              absolute inset-0 flex flex-col
              items-center justify-center gap-2
              bg-black/35
            "
          >
            <p className="text-xs font-bold uppercase tracking-[1.2px] text-white/70">
              Midnight
            </p>

            <p className="text-xs font-bold uppercase tracking-[1.2px] text-white/70">
              Drive
            </p>
          </div>

          {/* Play Button */}

          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              aria-label="Play album artwork sample"
              onClick={() => setShowSample(true)}
              className="
                flex size-14 items-center
                justify-center rounded-full
                border-2 border-white/40
                bg-white/15 text-white
                backdrop-blur-[2px]
                transition-colors hover:bg-white/25
              "
            >
              <Play size={24} fill="currentColor" />
            </button>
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
          {/* Heading */}

          <div className="flex items-start gap-3 sm:items-center">
            <div
              className="
                flex size-12 shrink-0 items-center
                justify-center rounded-full text-white
                bg-[linear-gradient(135deg,#ec4899,#f43f5e)]
              "
            >
              <Disc3 size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold leading-8 text-white sm:text-2xl">
                Album Artwork Videos
              </h2>

              <p className="mt-0.5 text-sm leading-5 text-[#a7a5b2]">
                Give your album or single artwork real
                motion. Create shareable animated artwork
                videos for social media, streaming and
                release promotions.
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
              Create Artwork Video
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
            aria-label="Album artwork sample"
            className="w-full max-w-xl rounded-2xl border border-[#30303d] bg-[#171720] p-5"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setShowSample(false);
              }
            }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Album Artwork Video Sample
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
              src="/images/services/album-artwork.png"
              alt="Album artwork video sample"
              className="max-h-[65dvh] w-full rounded-xl bg-black object-contain"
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
