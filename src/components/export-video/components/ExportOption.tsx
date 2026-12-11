
"use client";

import type { ReactNode } from "react";
import { EXPORT_ICON_PATH } from "../export.data";

interface ExportOptionProps {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  pro?: boolean;
  inlineCheck?: boolean;
  className?: string;
}

export default function ExportOption({
  selected,
  onClick,
  children,
  pro = false,
  inlineCheck = false,
  className = "",
}: ExportOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`
        relative flex min-w-0 items-center
        justify-center rounded-[12px]
        border-2 transition-colors
        ${
          selected
            ? "border-[#a855f7] bg-transparent text-white"
            : "border-[#2a2a45] bg-[#1e1e32] text-[#a7a5b2] hover:border-[#a855f7]/60"
        }
        ${className}
      `}
    >
      {children}

      {pro && (
        <span
          className="
            absolute right-[8px] top-[8px]
            rounded-[6px] bg-gradient-to-r
            from-[#a855f7] to-[#ec4899]
            px-[6px] py-px text-[10px]
            font-bold leading-[14px] text-white
          "
        >
          PRO
        </span>
      )}

      {selected && (
        <span
          className={`
            flex size-5 shrink-0 items-center
            justify-center rounded-full
            bg-[linear-gradient(135deg,#a855f7,#ec4899)]
            ${
              inlineCheck
                ? ""
                : "absolute right-[8px] top-[8px]"
            }
          `}
        >
          <img
            src={`${EXPORT_ICON_PATH}/check.svg`}
            alt=""
          />
        </span>
      )}
    </button>
  );
}
