
"use client";

import { useState } from "react";

import {
  EXPORT_ICON_PATH,
  formatTime,
} from "../export.data";

import type { ExportProject } from "../export.types";

interface ExportProjectDetailsProps {
  project: ExportProject;
  onTitleChange: (title: string) => void;
}

export default function ExportProjectDetails({
  project,
  onTitleChange,
}: ExportProjectDetailsProps) {
  const [editing, setEditing] = useState(false);

  return (
    <div
      className="
        flex min-h-[82px] w-full flex-wrap
        items-center gap-4 rounded-[12px]
        border border-[#2a2a45]
        bg-[#1e1e32] px-4 py-4
        sm:px-5
      "
    >
      {/* Thumbnail */}

      <img
        src={project.thumbnail}
        alt={project.title}
        className="
          h-12 w-16 shrink-0
          rounded-[14px] object-cover
        "
      />

      {/* Project Details */}

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          {editing ? (
            <input
              autoFocus
              value={project.title}
              onChange={(event) =>
                onTitleChange(event.target.value)
              }
              onBlur={() => setEditing(false)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  setEditing(false);
                }
              }}
              className="
                w-full rounded-md border
                border-[#a855f7] bg-[#12121f]
                px-2 py-1 text-sm outline-none
              "
            />
          ) : (
            <h3 className="truncate text-base font-semibold leading-6">
              {project.title}
            </h3>
          )}

          <button
            type="button"
            aria-label="Edit video title"
            onClick={() => setEditing(true)}
            className="shrink-0"
          >
            <img
              src={`${EXPORT_ICON_PATH}/edit.svg`}
              alt=""
            />
          </button>
        </div>

        <div
          className="
            mt-0.5 flex flex-wrap items-center
            gap-2 text-xs leading-4 text-[#a7a5b2]
          "
        >
          <span>{project.type}</span>
          <span>•</span>
          <span>{formatTime(project.duration)}</span>
          <span>•</span>
          <span>{project.resolution}</span>
        </div>
      </div>

      {/* Export Status */}

      <div className="flex shrink-0 items-center gap-2">
        <span
          className={`
            flex size-6 items-center justify-center
            rounded-full
            ${
              project.saved
                ? "bg-gradient-to-br from-[#22c55e] to-[#16a34a]"
                : "bg-[#2a2a45]"
            }
          `}
        >
          {project.saved && (
            <img
              src={`${EXPORT_ICON_PATH}/ready.svg`}
              alt=""
            />
          )}
        </span>

        <div>
          <p className="text-sm font-semibold leading-5">
            {project.saved
              ? "Ready to Export"
              : "Unsaved Changes"}
          </p>

          <p className="text-xs leading-4 text-[#a7a5b2]">
            {project.saved
              ? "All edits are saved."
              : "Save your changes first."}
          </p>
        </div>
      </div>
    </div>
  );
}
