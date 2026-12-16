
"use client";

import Link from "next/link";
import { FolderOpen } from "lucide-react";

import { primaryButton } from "./projects.data";

import type {
  Project,
  ProjectAction,
} from "./projects.types";
import ProjectCard from "./ProjectCard";

interface ProjectsGridProps {
  projects: Project[];
  /** No projects at all, as opposed to none matching the filter. */
  isEmpty: boolean;
  onAction: (
    action: ProjectAction,
    project: Project
  ) => void;
  onReset: () => void;
}

export default function ProjectsGrid({
  projects,
  isEmpty,
  onAction,
  onReset,
}: ProjectsGridProps) {
  if (projects.length === 0) {
    return (
      <div
        className="
          flex min-h-[320px] w-full
          flex-col items-center
          justify-center gap-4
          rounded-2xl border
          border-dashed border-[#2a2a45]
          px-6 py-12 text-center
        "
      >
        <div
          className="
            flex size-16 items-center
            justify-center rounded-2xl
            bg-[#1e1e32]
          "
        >
          <FolderOpen
            size={30}
            className="text-[#a855f7]"
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">
            {isEmpty ? "No projects yet" : "No projects found"}
          </h3>

          <p className="mt-2 text-sm text-[#a7a5b2]">
            {isEmpty
              ? "Upload a song to make your first video."
              : "Try another search or category."}
          </p>
        </div>

        {isEmpty ? (
          <Link href="/dashboard/create-video" className={primaryButton}>
            Create a Video
          </Link>
        ) : (
          <button
            type="button"
            onClick={onReset}
            className="cursor-pointer rounded-full border border-[#783bdb] px-5 py-2.5 text-sm text-[#c084fc] transition-colors hover:bg-[#783bdb]/15"
          >
            View All Projects
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className="
        grid w-full grid-cols-2
        items-start gap-4
        sm:grid-cols-3
        lg:grid-cols-4
        min-[1400px]:grid-cols-5
      "
    >
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onAction={onAction}
        />
      ))}
    </div>
  );
}
