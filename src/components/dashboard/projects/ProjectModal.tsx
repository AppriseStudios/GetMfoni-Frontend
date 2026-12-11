
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import {
  X,
  Clock,
  Film,
  Trash2,
  Pencil,
} from "lucide-react";

import {
  primaryButton,
  projectTypeLabels,
  projectStatusColors,
  getProjectStatus,
} from "./projects.data";

import type { Project } from "./projects.types";

interface ProjectModalProps {
  project: Project;
  mode: "view" | "rename" | "delete";
  onClose: () => void;
  onRename: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

export default function ProjectModal({
  project,
  mode,
  onClose,
  onRename,
  onDelete,
}: ProjectModalProps) {
  const [title, setTitle] =
    useState(project.title);

  const dialogRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";

    dialogRef.current
      ?.querySelector<HTMLElement>(
        mode === "rename" ? "input" : "button"
      )
      ?.focus();

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "Tab") {
        const elements =
          dialogRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input, a[href], video[controls]'
          );

        if (!elements?.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      previousFocus?.focus();
    };
  }, [onClose, mode]);

  const cancelButton = `
    cursor-pointer rounded-full
    border border-[#2a2a45]
    px-5 py-2.5 text-sm
    text-[#a7a5b2] transition-colors
    hover:border-[#783bdb]
    hover:text-white
  `;

  const modalTitle =
    mode === "view"
      ? "Project Details"
      : mode === "rename"
        ? "Rename Project"
        : "Delete Project";

  return (
    <div
      onClick={onClose}
      className="
        fixed inset-0 z-[100]
        flex items-center justify-center
        bg-black/75 p-4
        backdrop-blur-sm
      "
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) =>
          event.stopPropagation()
        }
        className={`
          max-h-[90dvh] w-full
          overflow-y-auto rounded-[20px]
          border border-[#2a2a45]
          bg-[#16162a] p-5
          text-white shadow-2xl sm:p-6
          ${
            mode === "view"
              ? "max-w-[680px]"
              : "max-w-[440px]"
          }
        `}
      >
        {/* Modal Header */}

        <div
          className="
            mb-5 flex items-center
            justify-between gap-3
          "
        >
          <h2
            id="project-modal-title"
            className="text-lg font-semibold"
          >
            {modalTitle}
          </h2>

          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="
              flex size-8 shrink-0
              cursor-pointer items-center
              justify-center rounded-full
              bg-[#252538] text-[#a7a5b2]
              hover:text-white
            "
          >
            <X size={18} />
          </button>
        </div>

        {/* View Project */}

        {mode === "view" && (
          <>
            <div
              className="
                relative aspect-video w-full
                overflow-hidden rounded-xl
                bg-black
              "
            >
              {project.videoUrl ? (
                <video
                  src={project.videoUrl}
                  poster={project.image}
                  controls
                  playsInline
                  preload="metadata"
                  className="size-full object-contain"
                />
              ) : (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="680px"
                  className="object-cover"
                />
              )}
            </div>

            <div className="mt-5">
              <h3 className="text-xl font-semibold">
                {project.title}
              </h3>

              <div
                className="
                  mt-3 flex flex-wrap
                  items-center gap-4
                  text-sm text-[#a7a5b2]
                "
              >
                <span className="flex items-center gap-2">
                  <Film size={16} />

                  {projectTypeLabels[project.type]}
                </span>

                <span className="flex items-center gap-2">
                  <Clock size={16} />

                  {project.duration}
                </span>

                <span className="flex items-center gap-2">
                  <span
                    className="size-2 rounded-full"
                    style={{
                      backgroundColor:
                        projectStatusColors[project.status],
                    }}
                  />

                  {getProjectStatus(project)}
                </span>
              </div>
            </div>

            {/* Rendering Progress */}

            {project.status === "rendering" && (
              <div
                className="
                  mt-5 rounded-xl border
                  border-[#2a2a45]
                  bg-[#1e1e32] p-4
                "
              >
                <div className="mb-3 flex justify-between text-sm">
                  <span className="text-[#a7a5b2]">
                    Rendering Progress
                  </span>

                  <span className="text-[#c084fc]">
                    {project.progress ?? 0}%
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label="Rendering progress"
                  aria-valuenow={project.progress ?? 0}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="
                    h-2 w-full overflow-hidden
                    rounded-full bg-[#2a2a45]
                  "
                >
                  <div
                    className="
                      h-full rounded-full
                      bg-[linear-gradient(90deg,#a855f7,#ec4899)]
                    "
                    style={{
                      width: `${project.progress ?? 0}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {!project.videoUrl && (
              <p className="mt-4 text-sm text-[#a7a5b2]">
                Video playback will be available
                once the project has a video source.
              </p>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className={cancelButton}
              >
                Close
              </button>
            </div>
          </>
        )}

        {/* Rename Project */}

        {mode === "rename" && (
          <form
            onSubmit={(event) => {
              event.preventDefault();

              if (title.trim()) {
                onRename(
                  project.id,
                  title.trim()
                );
              }
            }}
          >
            <p className="mb-4 text-sm leading-6 text-[#a7a5b2]">
              Enter a new name for your project.
            </p>

            <label
              htmlFor="project-name"
              className="mb-2 block text-sm font-medium"
            >
              Project Name
            </label>

            <input
              id="project-name"
              type="text"
              value={title}
              maxLength={80}
              required
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="Enter project name"
              className="
                w-full rounded-xl border
                border-[#2a2a45]
                bg-[#1e1e32]
                px-4 py-3 text-sm
                text-white outline-none
                placeholder:text-[#a7a5b2]
                focus:border-[#a855f7]
              "
            />

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className={cancelButton}
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={!title.trim()}
                className={primaryButton}
              >
                <Pencil size={15} />
                Save Changes
              </button>
            </div>
          </form>
        )}

        {/* Delete Project */}

        {mode === "delete" && (
          <>
            <div
              className="
                mb-4 flex size-14
                items-center justify-center
                rounded-2xl bg-red-500/10
              "
            >
              <Trash2
                size={25}
                className="text-red-400"
              />
            </div>

            <p className="text-sm leading-6 text-[#a7a5b2]">
              Are you sure you want to delete{" "}
              <strong className="text-white">
                {project.title}
              </strong>
              ? This will remove it from your
              project list.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className={cancelButton}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() =>
                  onDelete(project.id)
                }
                className="
                  inline-flex cursor-pointer
                  items-center justify-center
                  gap-2 rounded-full
                  bg-red-600 px-5 py-2.5
                  text-sm font-semibold
                  text-white transition-colors
                  hover:bg-red-500
                "
              >
                <Trash2 size={15} />
                Delete Project
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
