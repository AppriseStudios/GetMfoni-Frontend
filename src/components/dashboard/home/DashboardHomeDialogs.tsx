"use client";

import Link from "next/link";
import type { Dispatch, SetStateAction } from "react";
import DashboardIcon from "@/components/dashboard/home/DashboardIcon";
import { gradientButton } from "@/components/dashboard/home/dashboard-home.data";

export default function DashboardHomeDialogs({
  showHowItWorks, setShowHowItWorks,
}: {
  showHowItWorks: boolean;
  setShowHowItWorks: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <>
      {/* ========================================
          HOW IT WORKS MODAL
      ======================================== */}

      {showHowItWorks && (
        <div
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            bg-black/70 p-4 backdrop-blur-sm
          "
          onClick={() => setShowHowItWorks(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="how-it-works-title"
            onClick={(event) => event.stopPropagation()}
            className="
              w-full max-w-[480px]
              rounded-[20px] border border-[#2a2a45]
              bg-[#16162a] p-6 shadow-2xl
              sm:p-8
            "
          >
            <div className="mb-6 flex items-center justify-between">
              <h2
                id="how-it-works-title"
                className="text-xl font-bold"
              >
                How It Works
              </h2>

              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setShowHowItWorks(false)}
                className="
                  flex size-8 cursor-pointer
                  items-center justify-center
                  rounded-full bg-[#1e1e32]
                  text-xl text-[#a7a5b2]
                  hover:text-white
                "
              >
                ×
              </button>
            </div>

            <div className="flex flex-col gap-5">
              {[
                {
                  title: "Choose your video format",
                  description:
                    "Pick a music video, lyric video, album art video, Spotify Canvas or Apple Music motion art.",
                },
                {
                  title: "Upload your music",
                  description:
                    "Add your song and cover art, or choose a track you already uploaded.",
                },
                {
                  title: "Create and export",
                  description:
                    "Create your video, pay in the secure checkout, then download it.",
                },
              ].map((step, index) => (
                <div key={step.title} className="flex gap-4">
                  <span
                    className="
                      flex size-9 shrink-0 items-center
                      justify-center rounded-full
                      bg-[#783bdb] text-sm font-bold
                    "
                  >
                    {index + 1}
                  </span>

                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-semibold">
                      {step.title}
                    </h3>

                    <p className="text-[13px] leading-5 text-[#a7a5b2]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/dashboard/create-video"
              className={`${gradientButton} mt-8 min-h-12 w-full`}
            >
              Create New Video

              <DashboardIcon
                name="arrow-white.svg"
                size={16}
              />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
