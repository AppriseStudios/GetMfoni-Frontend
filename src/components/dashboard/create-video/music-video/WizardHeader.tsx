import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";

import VideoStepper from "./VideoStepper";
import { ICON_PATH } from "./music-video.data";

/** Breadcrumb, stepper and heading for the steps after "Add Audio". */
export default function WizardHeader({
  step,
  title,
  description,
}: {
  step: number;
  title: string;
  description: string;
}) {
  return (
    <header className="flex w-full flex-col gap-6">
      <div className="flex w-full flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Breadcrumb" className="flex shrink-0 items-center gap-2 text-sm">
          <Link
            href="/dashboard/create-video/music-video"
            className="flex items-center gap-2 text-[#a7a5b2] transition-colors hover:text-white"
          >
            <ArrowLeft size={16} />
            Create Video
          </Link>
          <ChevronRight size={14} className="text-[#a7a5b2]" />
          <span className="font-medium text-white">Music Video</span>
        </nav>
        <VideoStepper currentStep={step} />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7c3aed,#ec4899)]">
          <img src={`${ICON_PATH}/choose-style.svg`} alt="" className="block" />
        </div>
        <div className="flex min-w-0 flex-col gap-[2px]">
          <h1 className="text-xl font-bold leading-[30px] text-white sm:text-[24px]">{title}</h1>
          <p className="text-sm leading-5 text-[#a7a5b2]">{description}</p>
        </div>
      </div>
    </header>
  );
}
