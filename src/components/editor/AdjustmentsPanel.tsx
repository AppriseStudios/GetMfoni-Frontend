
"use client";

import { useState } from "react";

import {
  adjustmentControls,
  EDITOR_ICON_PATH,
} from "./editor.data";

import type {
  Adjustments,
  AdjustmentKey,
  AdjustmentTab,
} from "./editor.types";

interface AdjustmentsPanelProps {
  adjustments: Adjustments;
  onChange: (key: AdjustmentKey, value: number) => void;
  onReset: () => void;
}

export default function AdjustmentsPanel({
  adjustments,
  onChange,
  onReset,
}: AdjustmentsPanelProps) {
  const [tab, setTab] =
    useState<AdjustmentTab>("Adjustments");

  const controls =
    tab === "Adjustments"
      ? adjustmentControls
      : adjustmentControls.filter((item) =>
          ["saturation", "hue"].includes(item.key)
        );

  return (
    <aside
      className="
        w-full shrink-0 overflow-y-auto
        border-[#2a2a45] bg-[#16162a]
        p-5 xl:w-[220px] xl:border-l
      "
    >
      {/* Tabs */}

      <div className="mb-5 flex gap-4 border-b border-[#2a2a45]">
        {(["Adjustments", "Color"] as AdjustmentTab[])
          .map((item) => (
            <button
              key={item}
              onClick={() => setTab(item)}
              className={`
                border-b-2 pb-3 text-sm
                font-medium
                ${
                  tab === item
                    ? "border-[#a855f7] text-white"
                    : "border-transparent text-[#a7a5b2]"
                }
              `}
            >
              {item}
            </button>
          ))}
      </div>

      {/* Adjustment Controls */}

      <div className="flex flex-col gap-5">
        {controls.map((control) => {
          const value = adjustments[control.key];

          const percentage = ((value + 50) / 100) * 100;

          return (
            <div
              key={control.key}
              className="flex flex-col gap-[6px]"
            >
              <div className="flex items-center justify-between">
                <label
                  htmlFor={`adjustment-${control.key}`}
                  className="flex items-center gap-2 text-xs"
                >
                  <img
                    src={`${EDITOR_ICON_PATH}/${control.icon}`}
                    alt=""
                    className="block"
                  />

                  {control.label}
                </label>

                <span className="text-xs text-[#a7a5b2]">
                  {value >= 0 ? "+" : ""}{value}
                </span>
              </div>

              <input
                id={`adjustment-${control.key}`}
                type="range"
                min={-50}
                max={50}
                step={1}
                value={value}
                onChange={(event) =>
                  onChange(
                    control.key,
                    Number(event.target.value)
                  )
                }
                style={{
                  background: `linear-gradient(
                    to right,
                    #a855f7 0%,
                    #a855f7 ${percentage}%,
                    #2a2a45 ${percentage}%,
                    #2a2a45 100%
                  )`,
                }}
                className="
                  h-[6px] w-full cursor-pointer
                  appearance-none rounded-full
                  [&::-webkit-slider-thumb]:size-3
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:border-2
                  [&::-webkit-slider-thumb]:border-[#12121f]
                  [&::-webkit-slider-thumb]:bg-[#a855f7]
                  [&::-moz-range-thumb]:size-3
                  [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:border-2
                  [&::-moz-range-thumb]:border-[#12121f]
                  [&::-moz-range-thumb]:bg-[#a855f7]
                "
              />
            </div>
          );
        })}
      </div>

      <button
        onClick={onReset}
        className="
          mt-6 h-[42px] w-full rounded-full
          border border-[#2a2a45]
          bg-[#1e1e32] text-sm font-semibold
          transition-colors hover:bg-[#2a2a45]
        "
      >
        Reset All
      </button>
    </aside>
  );
}
