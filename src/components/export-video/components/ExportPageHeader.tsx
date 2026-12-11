import Link from "next/link";

import { EXPORT_ICON_PATH } from "../export.data";
import type { ExportProject } from "../export.types";

export default function ExportPageHeader({ project }: { project: ExportProject }) {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm leading-5 text-[#a7a5b2]"
      >
        <Link href="/dashboard/projects" aria-label="Back to My Videos">
          <img src={`${EXPORT_ICON_PATH}/back.svg`} alt="" />
        </Link>
        <Link href="/dashboard/projects" className="hover:text-white">
          My Videos
        </Link>
        <img src={`${EXPORT_ICON_PATH}/chevron-right.svg`} alt="" />
        <Link href="/editor" className="hover:text-white">
          {project.title} ({project.type})
        </Link>
        <img src={`${EXPORT_ICON_PATH}/chevron-right.svg`} alt="" />
        <span className="font-medium text-white">Export</span>
      </nav>

      <div className="flex items-center gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#7c3aed,#ec4899)]">
          <img src={`${EXPORT_ICON_PATH}/export.svg`} alt="" />
        </div>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold leading-tight sm:text-[30px] sm:leading-[37.5px]">
            Export Your Video
          </h1>
          <p className="mt-0.5 text-sm leading-5 text-[#a7a5b2]">
            Get your final video in the right format and quality for any platform.
          </p>
        </div>
      </div>
    </>
  );
}
