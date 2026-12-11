"use client";

import Image from "next/image";
import Link from "next/link";
import type { Dispatch, SetStateAction } from "react";
import DashboardIcon from "@/components/dashboard/home/DashboardIcon";
import { projectFilters, type DashboardProject } from "@/components/dashboard/home/dashboard-home.data";

export default function DashboardRecentProjects({
  activeFilter, setActiveFilter, filteredProjects, activeMenu, setActiveMenu,
  onClearFilters, onRename, onDelete,
}: {
  activeFilter: string;
  setActiveFilter: Dispatch<SetStateAction<string>>;
  filteredProjects: DashboardProject[];
  activeMenu: number | null;
  setActiveMenu: Dispatch<SetStateAction<number | null>>;
  onClearFilters: () => void;
  onRename: (project: DashboardProject) => void;
  onDelete: (id: number) => void;
}) {
  return (
          <section className="flex min-w-0 flex-col gap-4">

            {/* Heading and Filters */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 flex-wrap items-center gap-4">
                <h2 className="shrink-0 text-[18px] font-bold leading-7">
                  Recent Projects
                </h2>

                {/* Category Filter Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {projectFilters.map((filter) => {
                    const isActive =
                      activeFilter === filter.title;

                    return (
                      <button
                        key={filter.title}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() =>
                          setActiveFilter(filter.title)
                        }
                        className={`
                          flex min-h-[30px] shrink-0
                          cursor-pointer items-center gap-1.5
                          rounded-full border px-3 py-1.5
                          text-[12px] font-medium leading-4
                          transition-colors duration-200
                          ${
                            isActive
                              ? "border-transparent bg-[linear-gradient(90deg,#a855f7,#7c3aed)] text-white"
                              : "border-[#2a2a45] bg-[#1e1e32] text-[#a7a5b2] hover:border-[#783bdb] hover:text-white"
                          }
                        `}
                      >
                        <DashboardIcon
                          name={filter.icon}
                          size={12}
                          className={
                            isActive ? "brightness-0 invert" : ""
                          }
                        />

                        {filter.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Link
                href="/dashboard/projects"
                className="
                  ml-auto flex shrink-0 items-center
                  gap-1.5 text-[14px] leading-5
                  text-[#a7a5b2] transition-colors
                  hover:text-white
                "
              >
                View All Projects

                <DashboardIcon
                  name="arrow-right.svg"
                  size={14}
                />
              </Link>
            </div>

            {/* Recent Projects Grid */}
            <div
              className="
                grid grid-cols-1 gap-x-4 gap-y-6
                min-[480px]:grid-cols-2
                md:grid-cols-3
                xl:grid-cols-5
              "
            >
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex min-w-0 flex-col gap-2"
                >
                  {/* Project Thumbnail */}
                  <Link
                    href={`/dashboard/projects/${project.id}`}
                    className="
                      relative block aspect-[4/3]
                      w-full overflow-hidden rounded-[12px]
                    "
                  >
                    <Image
                      src={`/images/dashboard/${project.image}`}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 50vw"
                      className="
                        object-cover transition-transform
                        duration-500 group-hover:scale-105
                      "
                    />

                    {/* Video Duration */}
                    <span
                      className="
                        absolute bottom-2 right-2
                        rounded-[6px] bg-black/70
                        px-2 py-0.5
                        text-[12px] font-medium leading-4
                      "
                    >
                      {project.duration}
                    </span>

                    {/* Hover Play Icon */}
                    <div
                      className="
                        absolute inset-0 flex items-center
                        justify-center bg-black/20
                        opacity-0 transition-opacity
                        group-hover:opacity-100
                      "
                    >
                      <span
                        className="
                          flex size-11 items-center
                          justify-center rounded-full
                          border border-white/30
                          bg-black/40 backdrop-blur-sm
                        "
                      >
                        <DashboardIcon
                          name="play.svg"
                          size={20}
                        />
                      </span>
                    </div>
                  </Link>

                  {/* Project Details */}
                  <div className="flex min-w-0 items-start justify-between gap-1">
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <Link
                        href={`/dashboard/projects/${project.id}`}
                        className="
                          truncate text-[14px]
                          font-semibold leading-5
                          transition-colors hover:text-[#c084fc]
                        "
                      >
                        {project.title}
                      </Link>

                      <div className="flex min-w-0 items-start gap-1.5">
                        <span
                          aria-hidden="true"
                          className="mt-1 size-2 shrink-0 rounded-full"
                          style={{
                            backgroundColor:
                              project.statusColor,
                          }}
                        />

                        <p className="text-[12px] leading-4 text-[#a7a5b2]">
                          {project.type} • {project.status}
                        </p>
                      </div>
                    </div>

                    {/* Project Options Menu */}
                    <div className="relative shrink-0">
                      <button
                        type="button"
                        aria-label={`Options for ${project.title}`}
                        aria-expanded={
                          activeMenu === project.id
                        }
                        onClick={() =>
                          setActiveMenu((previous) =>
                            previous === project.id
                              ? null
                              : project.id
                          )
                        }
                        className="
                          flex size-6 cursor-pointer
                          items-center justify-center
                          rounded-md transition-colors
                          hover:bg-[#30303d]
                        "
                      >
                        <DashboardIcon
                          name="more.svg"
                          size={16}
                        />
                      </button>

                      {activeMenu === project.id && (
                        <div
                          className="
                            absolute right-0 top-8 z-20
                            w-[150px] rounded-[10px]
                            border border-[#2a2a45]
                            bg-[#1e1e32] p-1.5 shadow-xl
                          "
                        >
                          <Link
                            href={`/dashboard/projects/${project.id}`}
                            className="
                              block rounded-md px-3 py-2
                              text-[13px] hover:bg-[#303047]
                            "
                          >
                            Open Project
                          </Link>

                          <button
                            type="button"
                            onClick={() => onRename(project)}
                            className="
                              block w-full cursor-pointer
                              rounded-md px-3 py-2
                              text-left text-[13px]
                              hover:bg-[#303047]
                            "
                          >
                            Rename
                          </button>

                          <button
                            type="button"
                            onClick={() => onDelete(project.id)}
                            className="
                              block w-full cursor-pointer
                              rounded-md px-3 py-2
                              text-left text-[13px]
                              text-red-400 hover:bg-red-500/10
                            "
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Empty State */}
            {filteredProjects.length === 0 && (
              <div
                className="
                  flex min-h-[200px] flex-col
                  items-center justify-center gap-3
                  rounded-[16px] border border-dashed
                  border-[#30303d] p-6 text-center
                "
              >
                <DashboardIcon
                  name="projects.svg"
                  size={32}
                />

                <h3 className="text-base font-semibold">
                  No projects found
                </h3>

                <p className="text-sm text-[#a7a5b2]">
                  Try another search or select a different category.
                </p>

                <button
                  type="button"
                  onClick={onClearFilters}
                  className="
                    cursor-pointer text-sm
                    font-medium text-[#c084fc]
                    hover:text-white
                  "
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
  );
}
