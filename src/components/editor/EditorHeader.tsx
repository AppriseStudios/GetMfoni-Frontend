
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Pencil,
  Undo2,
  Redo2,
  Play,
  Bell,
  Coins,
} from "lucide-react";

interface EditorHeaderProps {
  title: string;
  saved: boolean;
  canUndo: boolean;
  canRedo: boolean;
  onTitleChange: (title: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onSave: () => void;
  onPreview: () => void;
  onRender: () => void;
}

const iconButton = `
  flex size-8 shrink-0 items-center
  justify-center rounded-full border
  border-[#2a2a45] bg-[#1e1e32]
  text-[#a7a5b2] hover:text-white
  disabled:opacity-40
`;

const actionButton = `
  flex h-[34px] shrink-0 items-center
  justify-center gap-2 rounded-full
  border border-[#2a2a45] bg-[#1e1e32]
  px-4 text-sm font-medium text-white
  hover:bg-[#2a2a45]
`;

export default function EditorHeader({
  title,
  saved,
  canUndo,
  canRedo,
  onTitleChange,
  onUndo,
  onRedo,
  onSave,
  onPreview,
  onRender,
}: EditorHeaderProps) {
  const [editing, setEditing] = useState(false);

  return (
    <header
      className="
        flex min-h-14 w-full shrink-0
        flex-wrap items-center justify-between
        gap-3 border-b border-[#2a2a45]
        bg-[#16162a] px-5 py-2
        xl:flex-nowrap
      "
    >
      <div className="flex min-w-0 items-center gap-4">
        {/* Logo */}

        <Link
          href="/dashboard"
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex items-end gap-[2px]">
            {[12, 18, 24, 18, 12].map((height, i) => (
              <span
                key={i}
                style={{ height }}
                className="
                  w-1 rounded-sm
                  bg-gradient-to-t
                  from-[#783bdb] to-[#ec4899]
                "
              />
            ))}
          </div>

          <div className="hidden sm:block">
            <h1 className="text-lg font-bold leading-[25px]">
              GetMfoni
            </h1>

            <p className="text-[10px] leading-[15px] text-[#a7a5b2]">
              by Apprise Studios
            </p>
          </div>
        </Link>

        {/* Project Breadcrumb */}

        <div
          className="
            flex min-w-0 items-center gap-2
            text-sm xl:pl-4
          "
        >
          <Link
            href="/dashboard/projects"
            className="
              flex shrink-0 items-center gap-2
              text-[#a7a5b2] hover:text-white
            "
          >
            <ArrowLeft size={15} />

            <span className="hidden lg:inline">
              My Projects
            </span>
          </Link>

          <ChevronRight
            size={13}
            className="shrink-0 text-[#a7a5b2]"
          />

          {editing ? (
            <input
              autoFocus
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              onBlur={() => setEditing(false)}
              onKeyDown={(e) => {
                if (e.key === "Enter") setEditing(false);
              }}
              className="
                w-40 rounded-md border
                border-[#a855f7] bg-[#12121f]
                px-2 py-1 outline-none
                lg:w-56
              "
            />
          ) : (
            <span className="truncate font-medium">
              {title}
            </span>
          )}

          <button
            aria-label="Rename project"
            onClick={() => setEditing(true)}
            className="shrink-0 text-[#a7a5b2]"
          >
            <Pencil size={13} />
          </button>

          <span
            className="
              hidden rounded-full border
              border-[#2a2a45] bg-[#242438]
              px-2.5 py-1 text-xs
              text-[#a7a5b2] sm:inline
            "
          >
            {saved ? "Saved" : "Draft"}
          </span>
        </div>
      </div>

      {/* Header Actions */}

      <div className="flex flex-wrap items-center gap-2">
        <button
          aria-label="Undo"
          disabled={!canUndo}
          onClick={onUndo}
          className={iconButton}
        >
          <Undo2 size={15} />
        </button>

        <button
          aria-label="Redo"
          disabled={!canRedo}
          onClick={onRedo}
          className={iconButton}
        >
          <Redo2 size={15} />
        </button>

        <button
          onClick={onSave}
          className={actionButton}
        >
          Save
        </button>

        <button
          onClick={onPreview}
          className={actionButton}
        >
          <Play size={13} />
          Preview
        </button>

        <button
          onClick={onRender}
          className="
            flex h-8 shrink-0 items-center
            gap-2 rounded-full
            bg-[linear-gradient(90deg,#a855f7,#ec4899)]
            px-5 text-sm font-semibold
            hover:opacity-90
          "
        >
          Render Video
          <ArrowRight size={13} />
        </button>

        <div className="hidden items-center gap-2 2xl:flex">
          <button
            aria-label="Notifications"
            className={`${iconButton} relative`}
          >
            <Bell size={16} />

            <span
              className="
                absolute right-1 top-1
                size-2 rounded-full bg-[#ec4899]
              "
            />
          </button>

          <div className={actionButton}>
            <span
              className="
                flex size-4 items-center
                justify-center rounded-md
                bg-orange-500
              "
            >
              <Coins size={10} />
            </span>

            12 Credits
          </div>

          <img
            src="/images/editor/avatar.png"
            alt="Profile"
            className="size-8 rounded-full object-cover"
          />

          <ChevronDown
            size={14}
            className="text-[#a7a5b2]"
          />
        </div>
      </div>
    </header>
  );
}
