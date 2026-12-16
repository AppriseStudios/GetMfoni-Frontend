
"use client";

import { projectFilters } from "./projects.data";

import type {
  ProjectFilter,
} from "./projects.types";

interface ProjectsFilterProps {
  activeFilter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
}

export default function ProjectsFilter({
  activeFilter,
  onFilterChange,
}: ProjectsFilterProps) {
  return (
    <div
      className="
        flex w-full flex-col
        items-start gap-3
        xl:flex-row xl:items-center
        xl:gap-6
      "
    >
      {/* Section Heading */}

      <h2
        className="
          shrink-0 text-[18px]
          font-bold leading-7 text-white
        "
      >
        Recent Projects
      </h2>

      {/* Filter Buttons */}

      <div
        aria-label="Filter projects by status"
        className="
          flex w-full min-w-0
          flex-wrap items-center gap-2
          xl:w-auto
        "
      >
        {projectFilters.map((filter) => {
          const isActive =
            activeFilter === filter.value;

          return (
            <button
              key={filter.value}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                onFilterChange(filter.value)
              }
              className={`
                inline-flex shrink-0
                cursor-pointer items-center
                justify-center gap-[6px]
                whitespace-nowrap
                rounded-[14px] border
                text-[12px] font-medium
                leading-4 transition-all
                duration-200
                ${
                  isActive
                    ? `
                      border-transparent
                      bg-[linear-gradient(90deg,#a855f7,#7c3aed)]
                      px-3 py-[6px]
                      text-white
                    `
                    : `
                      border-[#2a2a45]
                      bg-[#1e1e32]
                      px-[13px] py-[7px]
                      text-[#a7a5b2]
                      hover:border-[#783bdb]
                      hover:text-white
                    `
                }
              `}
            >
              <span
                className="
                  flex size-3 shrink-0
                  items-center justify-center
                "
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/icons/projects/${filter.icon}`}
                  alt=""
                  className={`
                    block
                    ${isActive ? "brightness-0 invert" : ""}
                  `}
                />
              </span>

              {filter.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
