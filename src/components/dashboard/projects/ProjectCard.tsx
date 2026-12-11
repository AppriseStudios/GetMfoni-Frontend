
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import {
  Eye,
  Pencil,
  Copy,
  Trash2,
  Play,
} from "lucide-react";

import {
  projectTypeLabels,
  projectStatusColors,
  getProjectStatus,
} from "./projects.data";

import type {
  Project,
  ProjectAction,
} from "./projects.types";

interface ProjectCardProps {
  project: Project;
  onAction: (
    action: ProjectAction,
    project: Project
  ) => void;
}

const menuItems = [
  {
    label: "View Project",
    action: "view",
    icon: Eye,
  },
  {
    label: "Rename",
    action: "rename",
    icon: Pencil,
  },
  {
    label: "Duplicate",
    action: "duplicate",
    icon: Copy,
  },
  {
    label: "Delete",
    action: "delete",
    icon: Trash2,
  },
] as const;

export default function ProjectCard({
  project,
  onAction,
}: ProjectCardProps) {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click.

  useEffect(() => {
    const handleOutsideClick = (
      event: MouseEvent
    ) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(
          event.target as Node
        )
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <article
      className="
        flex w-full min-w-0
        flex-col gap-2
      "
    >
      {/* Project Thumbnail */}

      <button
        type="button"
        aria-label={`View ${project.title}`}
        onClick={() => onAction("view", project)}
        className="
          group relative block w-full
          cursor-pointer overflow-hidden
          rounded-[12px] bg-[#1e1e32]
          aspect-[4/3]
          focus-visible:outline-2
          focus-visible:outline-[#a855f7]
        "
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="
            (max-width: 639px) 50vw,
            (max-width: 1023px) 33vw,
            (max-width: 1399px) 25vw,
            220px
          "
          className="
            object-cover
            transition-transform duration-300
            group-hover:scale-105
          "
        />

        {/* Duration Badge */}

        <span
          className="
            absolute bottom-2 right-2 z-10
            rounded-[6px] bg-black/70
            px-2 py-[2px]
            text-[12px] font-medium
            leading-4 text-white
          "
        >
          {project.duration}
        </span>

        {/* Hover Preview Icon */}

        <div
          className="
            absolute inset-0 flex
            items-center justify-center
            bg-black/25 opacity-0
            transition-opacity duration-200
            group-hover:opacity-100
            group-focus-visible:opacity-100
          "
        >
          <span
            className="
              flex size-11 items-center
              justify-center rounded-full
              bg-white/20 backdrop-blur-sm
            "
          >
            <Play
              size={20}
              className="ml-0.5 fill-white text-white"
            />
          </span>
        </div>
      </button>

      {/* Project Information */}

      <div
        className="
          flex w-full items-start
          justify-between gap-2
        "
      >
        <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
          <h3
            className="
              truncate text-[14px]
              font-semibold leading-5
              text-white
            "
            title={project.title}
          >
            {project.title}
          </h3>

          {/* Project Status */}

          <div className="flex min-w-0 items-start gap-[6px]">
            <span
              className="
                mt-1 size-2 shrink-0
                rounded-full
              "
              style={{
                backgroundColor:
                  projectStatusColors[project.status],
              }}
            />

            <p
              className="
                text-[12px] font-normal
                leading-4 text-[#a7a5b2]
              "
            >
              {projectTypeLabels[project.type]}
              {" • "}
              {getProjectStatus(project)}
            </p>
          </div>
        </div>

        {/* Three Dot Menu */}

        <div
          ref={menuRef}
          className="relative shrink-0 pt-[2px]"
        >
          <button
            type="button"
            aria-label={`Options for ${project.title}`}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              flex size-4 cursor-pointer
              items-center justify-center
              text-[#a7a5b2]
              hover:text-white
            "
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                project.id === "out-of-time"
                  ? "/icons/projects/more-last.svg"
                  : "/icons/projects/more.svg"
              }
              alt=""
              className="block"
            />
          </button>

          {menuOpen && (
            <div
              className="
                absolute right-0 top-full
                z-40 mt-2 w-[175px]
                rounded-xl border
                border-[#2a2a45]
                bg-[#1e1e32] p-1.5
                shadow-xl
              "
            >
              {menuItems.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.action}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onAction(item.action, project);
                    }}
                    className={`
                      flex w-full cursor-pointer
                      items-center gap-3
                      rounded-lg px-3 py-2.5
                      text-left text-[13px]
                      transition-colors
                      ${
                        item.action === "delete"
                          ? "text-red-400 hover:bg-red-500/10"
                          : "text-[#a7a5b2] hover:bg-[#2a2a45] hover:text-white"
                      }
                    `}
                  >
                    <Icon size={15} />

                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
