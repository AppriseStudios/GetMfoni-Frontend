
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";

import VideoStepper from "./VideoStepper";
import { ICON_PATH, embedSteps } from "./music-video.data";

interface MusicVideoHeaderProps {
  /** The kind of video, such as "Lyric Video". */
  name: string;
  currentStep?: number;
}

export default function MusicVideoHeader({
  name,
  currentStep = 1,
}: MusicVideoHeaderProps) {
  return (
    <header className="flex w-full flex-col gap-6">
      {/* Breadcrumb and Stepper */}

      <div
        className="
          flex w-full flex-col gap-5
          lg:flex-row lg:items-center
          lg:justify-between
        "
      >
        <nav
          aria-label="Breadcrumb"
          className="
            flex shrink-0 items-center
            gap-2 text-sm
          "
        >
          <Link
            href="/dashboard"
            className="
              flex items-center gap-2
              text-[#a7a5b2]
              transition-colors hover:text-white
            "
          >
            <ArrowLeft size={16} />
            Create Video
          </Link>

          <ChevronRight
            size={14}
            className="text-[#a7a5b2]"
          />

          <span className="font-medium text-white">
            {name}
          </span>
        </nav>

        <VideoStepper currentStep={currentStep} steps={embedSteps} />
      </div>

      {/* Page Heading */}

      <div className="flex items-center gap-4">
        <div
          className="
            flex size-12 shrink-0
            items-center justify-center
            rounded-full
            bg-[linear-gradient(135deg,#7c3aed,#ec4899)]
          "
        >
          <img
            src={`${ICON_PATH}/video.svg`}
            alt=""
            className="block"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-[2px]">
          <h1
            className="
              text-xl font-bold
              leading-[30px] text-white
              sm:text-[24px]
            "
          >
            Create: {name}
          </h1>

          <p className="text-sm leading-5 text-[#a7a5b2]">
            Add your track, then create your video
            in a few steps.
          </p>
        </div>
      </div>
    </header>
  );
}
