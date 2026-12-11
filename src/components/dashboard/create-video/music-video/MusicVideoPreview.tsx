
"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

import {
  ICON_PATH,
  previewFeatures,
} from "./music-video.data";

interface MusicVideoPreviewProps {
  videoUrl?: string;
}

export default function MusicVideoPreview({
  videoUrl,
}: MusicVideoPreviewProps) {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <>
      <aside
        className="
          relative min-h-[320px] w-full
          overflow-hidden rounded-[16px]
          bg-[#1e1e32]
          xl:min-h-[480px]
          xl:w-[270px] xl:shrink-0
        "
      >
        <Image
          src="/images/create-video/music-video-preview.png"
          alt="Music video artist under purple and pink lighting"
          fill
          priority
          sizes="(min-width: 1280px) 270px, 100vw"
          className="object-cover object-center"
        />

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-black/30" />

        {/* Play Button */}

        <div className="absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            aria-label="Play music video preview"
            onClick={() => setShowPreview(true)}
            className="
              flex size-14 cursor-pointer
              items-center justify-center
              rounded-full border-2
              border-white/60 bg-white/20
              backdrop-blur-sm
              transition-all duration-200
              hover:scale-110 hover:bg-white/30
            "
          >
            <img
              src={`${ICON_PATH}/play.svg`}
              alt=""
              className="block"
            />
          </button>
        </div>

        {/* Feature Highlights */}

        <div
          className="
            absolute bottom-6 left-5 right-4
            flex flex-col gap-2
          "
        >
          {previewFeatures.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-2"
            >
              <span
                className="
                  flex size-5 shrink-0
                  items-center justify-center
                  rounded-full
                  bg-[linear-gradient(135deg,#a855f7,#ec4899)]
                "
              >
                <img
                  src={`${ICON_PATH}/check.svg`}
                  alt=""
                />
              </span>

              <span className="text-sm font-medium text-white">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </aside>

      {/* Preview Modal */}

      {showPreview && (
        <div
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            bg-black/80 p-4 backdrop-blur-sm
          "
          onClick={() => setShowPreview(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Music video preview"
            onClick={(event) => event.stopPropagation()}
            className="
              relative w-full max-w-3xl
              rounded-2xl border border-[#2a2a45]
              bg-[#16162a] p-5
            "
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                Music Video Preview
              </h2>

              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setShowPreview(false)}
                className="cursor-pointer text-[#a7a5b2] hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            {videoUrl ? (
              <video
                src={videoUrl}
                controls
                autoPlay
                playsInline
                className="aspect-video w-full rounded-xl bg-black"
              />
            ) : (
              <div className="flex min-h-[240px] items-center justify-center rounded-xl bg-[#12121f] p-6 text-center">
                <p className="text-sm text-[#a7a5b2]">
                  Music video preview will be available
                  when a preview video source is connected.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
