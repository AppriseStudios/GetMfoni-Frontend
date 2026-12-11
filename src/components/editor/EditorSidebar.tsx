
"use client";

import {
  editorTools,
  EDITOR_ICON_PATH,
} from "./editor.data";

import type { EditorTool } from "./editor.types";

interface EditorSidebarProps {
  activeTool: EditorTool;
  onToolChange: (tool: EditorTool) => void;
}

export default function EditorSidebar({
  activeTool,
  onToolChange,
}: EditorSidebarProps) {
  return (
    <aside
      className="
        flex w-full shrink-0 gap-0.5
        overflow-x-auto border-b
        border-[#2a2a45] bg-[#19192d]
        px-[6px] py-3
        lg:w-[72px] lg:flex-col
        lg:border-b-0 lg:border-r
      "
    >
      {editorTools.map((tool) => {
        const active = activeTool === tool.label;

        return (
          <button
            key={tool.label}
            type="button"
            aria-pressed={active}
            onClick={() => onToolChange(tool.label)}
            className={`
              flex h-[66px] w-[59px]
              shrink-0 flex-col items-center
              justify-center gap-[6px]
              rounded-[14px] text-xs
              font-medium transition-colors
              ${
                active
                  ? "bg-[linear-gradient(135deg,#7c3aed,#a855f7)] text-white"
                  : "text-[#9694b2] hover:bg-[#242438]"
              }
            `}
          >
            <img
              src={`${EDITOR_ICON_PATH}/${tool.icon}`}
              alt=""
              className={`block ${active ? "brightness-0 invert" : ""}`}
            />

            {tool.label}
          </button>
        );
      })}
    </aside>
  );
}
