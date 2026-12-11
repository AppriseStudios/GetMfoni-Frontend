"use client";

import Image from "next/image";
import Link from "next/link";
import DashboardIcon from "@/components/dashboard/home/DashboardIcon";
import { gradientButton } from "@/components/dashboard/home/dashboard-home.data";

export default function DashboardWelcomeSection({
  onShowHowItWorks,
}: { onShowHowItWorks: () => void }) {
  return (
          <section
            className="
              relative isolate flex min-h-[264px]
              w-full items-center overflow-hidden
              rounded-[16px]
              bg-[linear-gradient(90deg,#2d1050_0%,#4a0e82_40%,#6b1a9e_70%,#1a0a2e_100%)]
              px-6 py-8
              sm:px-8 xl:px-10
            "
          >
            {/* Original Figma Hero Image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-20"
            >
              <Image
                src="/images/dashboard/hero-banner.png"
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) calc(100vw - 284px), 100vw"
                className="object-cover object-center"
              />
            </div>

            {/* Dark gradient overlay */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-0 -z-10
                bg-[linear-gradient(90deg,rgba(20,5,45,0.95)_0%,rgba(20,5,45,0.65)_35%,rgba(20,5,45,0.15)_70%,rgba(40,5,55,0.25)_100%)]
              "
            />

            {/* Hero content */}
            <div className="flex w-full max-w-[520px] flex-col items-start gap-3">
              <h1
                className="
                  text-[25px] font-bold leading-[1.25]
                  sm:text-[28px]
                  xl:text-[30px] xl:leading-[37.5px]
                "
              >
                Create Stunning
                <br className="hidden sm:block" />{" "}
                Music Videos with{" "}
                <span className="text-[#c084fc]">
                  GetMfoni
                </span>
              </h1>

              <p
                className="
                  max-w-[440px]
                  text-[13px] font-normal
                  leading-[22.75px] text-[#a7a5b2]
                  sm:text-[14px]
                "
              >
                Turn your music into visual stories. Create music
                videos, lyric videos, canvases and more — powered
                by Rotor.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <Link
                  href="/dashboard/create-video"
                  className={`${gradientButton} min-h-[42px] px-5 py-[10px]`}
                >
                  <DashboardIcon name="play.svg" size={16} />

                  Create New Video

                  <DashboardIcon
                    name="arrow-white.svg"
                    size={16}
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => onShowHowItWorks()}
                  className="
                    inline-flex min-h-[42px]
                    cursor-pointer items-center
                    justify-center gap-2
                    rounded-full border border-white/25
                    bg-white/[0.03] px-5 py-[10px]
                    text-[14px] font-semibold
                    transition-colors hover:bg-white/10
                  "
                >
                  <DashboardIcon name="info.svg" size={16} />

                  How It Works
                </button>
              </div>
            </div>
          </section>
  );
}
