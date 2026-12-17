
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Music2,
  Apple,
  Play,
  Check,
  ArrowRight,
  X,
} from "lucide-react";

const features = [
  "Animate your existing album artwork",
  "Maintain your original art and branding",
  "Add subtle or dynamic motion effects",
  "High-quality, platform-ready output",
  "Designed for Apple Music releases",
  "A more immersive album experience",
];

export default function AppleMusicSection() {
  const [showSample, setShowSample] = useState(false);

  return (
    <section
      id="apple-music"
      className="w-full scroll-mt-28 bg-[#101015] px-4 pb-6 sm:px-6 lg:px-10"
    >
      <div
        className="
          mx-auto flex w-full max-w-[1280px]
          flex-col overflow-hidden rounded-2xl
          border border-[#30303d] bg-[#171720]
          lg:min-h-[370px] lg:flex-row-reverse
        "
      >
        {/* Apple Music Preview */}

        <div
          className="
            relative flex h-[300px] w-full
            shrink-0 items-center justify-center
            overflow-hidden bg-[#101015]
            sm:h-[368px] lg:h-auto
            lg:w-[30%] xl:w-[380px]
          "
        >
          {/* Apple Music Branding */}

          <div className="absolute right-4 top-4 flex items-center gap-1 text-white">
            <Apple size={17} fill="currentColor" />

            <span className="text-xs font-semibold">
              Music
            </span>
          </div>

          {/* Layered Artwork */}

          <div className="relative size-[200px]">
            <div
              className="
                absolute left-5 top-5 size-40
                overflow-hidden rounded-[50px]
                shadow-[0_25px_50px_-12px_#00000040]
              "
            >
              <img
                src="/images/services/apple-music.png"
                alt="Apple Music album artwork"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Artwork Overlay */}

            <div
              className="
                absolute right-0 top-[5px]
                size-[130px] overflow-hidden
                rounded-[14px] opacity-60
              "
            >
              <img
                src="/images/services/apple-music-overlay.png"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>

            {/* Play Button */}

            <div className="absolute inset-x-0 bottom-0 flex justify-center">
              <button
                type="button"
                aria-label="Play Apple Music sample"
                onClick={() => setShowSample(true)}
                className="
                  flex size-11 items-center
                  justify-center rounded-full
                  border border-white/40
                  bg-white/15 text-white
                  backdrop-blur-sm hover:bg-white/25
                "
              >
                <Play size={19} fill="currentColor" />
              </button>
            </div>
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
                bg-[linear-gradient(135deg,#fc3c44,#ff6b6b)]
              "
            >
              <Music2 size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold leading-8 text-white sm:text-2xl">
                Apple Music Album Motion
              </h2>

              <p className="mt-0.5 text-sm leading-5 text-[#a7a5b2]">
                Transform your album artwork into an
                animated motion visual designed for Apple
                Music&apos;s album motion format.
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
              Create Apple Music Motion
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
            aria-label="Apple Music sample"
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
                Apple Music Motion Sample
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
              src="/images/services/apple-music.png"
              alt="Apple Music album motion sample"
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
