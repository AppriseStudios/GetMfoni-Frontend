
import Link from "next/link";

import OpenVideosButton from "./OpenVideosButton";
import { primaryButton } from "./projects.data";

export default function ProjectsHeader() {
  return (
    <header
      className="
        flex w-full flex-wrap
        items-center justify-between
        gap-4
      "
    >
      {/* Heading */}

      <div className="flex flex-col gap-1">
        <h1
          className="
            text-[24px] font-bold
            leading-8 text-white
          "
        >
          My Videos
        </h1>

        <p
          className="
            text-[14px] font-normal
            leading-5 text-[#a7a5b2]
          "
        >
          Your tracks are below. Open your videos to continue or download them.
        </p>
      </div>

      {/* Create New Project */}

      <div className="flex flex-wrap items-start gap-3">
      <OpenVideosButton />
      <Link
        href="/dashboard/create-video/music-video"
        className={primaryButton}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icons/projects/create.svg"
          alt=""
          className="block shrink-0"
        />

        Create New
      </Link>
      </div>
    </header>
  );
}
