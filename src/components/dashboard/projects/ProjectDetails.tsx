import Image from "next/image";
import Link from "next/link";

import type { Project } from "./projects.types";
import {
  getProjectStatus,
  projectTypeLabels,
} from "./projects.data";

export default function ProjectDetails({ project }: { project: Project }) {
  return (
    <main className="flex min-h-[calc(100dvh-72px)] flex-col gap-6 bg-[#12121f] px-4 py-6 text-white sm:px-6 lg:px-8">
      <Link
        href="/dashboard/projects"
        className="w-fit text-sm text-[#a7a5b2] transition-colors hover:text-white"
      >
        ← Back to Projects
      </Link>

      <section className="grid gap-6 rounded-2xl border border-[#2a2a45] bg-[#1e1e32] p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
          <Image
            src={project.image.startsWith("/") ? project.image : `/images/dashboard/${project.image}`}
            alt={`${project.title} preview`}
            fill
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-4">
          <div>
            <p className="text-sm text-[#a7a5b2]">{projectTypeLabels[project.type]}</p>
            <h1 className="mt-1 text-2xl font-bold">{project.title}</h1>
          </div>
          <dl className="grid grid-cols-2 gap-3 rounded-xl border border-[#2a2a45] bg-[#16162a] p-4 text-sm">
            <dt className="text-[#a7a5b2]">Status</dt>
            <dd className="text-right font-medium">{getProjectStatus(project)}</dd>
            <dt className="text-[#a7a5b2]">Duration</dt>
            <dd className="text-right font-medium">{project.duration}</dd>
          </dl>
          <Link
            href="/editor"
            className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#a855f7] to-[#ec4899] px-6 text-sm font-semibold"
          >
            Open Editor
          </Link>
        </div>
      </section>
    </main>
  );
}
