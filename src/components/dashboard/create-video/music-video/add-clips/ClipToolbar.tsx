
"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

import { CLIP_ICON_PATH } from "./clips.data";

import type {
  ClipTab,
  ClipFilter,
  ClipSort,
} from "./clips.types";

interface ClipToolbarProps {
  activeTab: ClipTab;
  filter: ClipFilter;
  sort: ClipSort;
  onTabChange: (tab: ClipTab) => void;
  onFilterChange: (filter: ClipFilter) => void;
  onSortChange: (sort: ClipSort) => void;
}

const filterOptions: {
  label: string;
  value: ClipFilter;
}[] = [
  { label: "All Clips", value: "all" },
  { label: "Available Clips", value: "available" },
  { label: "Selected Clips", value: "selected" },
  { label: "Premium Clips", value: "premium" },
];

const sortOptions: {
  label: string;
  value: ClipSort;
}[] = [
  { label: "Default", value: "default" },
  { label: "Name (A-Z)", value: "name-asc" },
  { label: "Name (Z-A)", value: "name-desc" },
  { label: "Shortest First", value: "duration-asc" },
  { label: "Longest First", value: "duration-desc" },
];

export default function ClipToolbar({
  activeTab,
  filter,
  sort,
  onTabChange,
  onFilterChange,
  onSortChange,
}: ClipToolbarProps) {
  const [openMenu, setOpenMenu] = useState<
    "filter" | "sort" | null
  >(null);

  const menuRef = useRef<HTMLDivElement>(null);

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
        setOpenMenu(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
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

  const tabs = [
    {
      id: "stock" as const,
      label: "Stock Footage",
      icon: "stock-footage.svg",
    },
    {
      id: "uploads" as const,
      label: "My Uploads",
      icon: "my-uploads.svg",
    },
  ];

  return (
    <div
      className="
        flex w-full flex-col gap-3
        sm:flex-row sm:items-center
        sm:justify-between
      "
    >
      {/* Tabs */}

      <div
        role="tablist"
        aria-label="Clip source"
        className="
          flex w-fit max-w-full
          items-center gap-2
          border-b border-[#2a2a45]
        "
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => {
              onTabChange(tab.id);
              setOpenMenu(null);
            }}
            className={`
              flex cursor-pointer items-center
              gap-2 whitespace-nowrap
              border-b-2 px-4 py-3
              text-sm font-medium
              transition-colors
              ${
                activeTab === tab.id
                  ? "border-[#a855f7] text-white"
                  : `
                    border-transparent
                    text-[#a7a5b2]
                    hover:text-white
                  `
              }
            `}
          >
            <img
              src={`${CLIP_ICON_PATH}/${tab.icon}`}
              alt=""
              className="block"
            />

            {tab.label}
          </button>
        ))}
      </div>

      {/* Filter and Sort */}

      {activeTab === "stock" && (
        <div
          ref={menuRef}
          className="
            flex items-center
            justify-end gap-2
          "
        >
          {/* Filter Dropdown */}

          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "filter"}
              onClick={() =>
                setOpenMenu(
                  openMenu === "filter"
                    ? null
                    : "filter"
                )
              }
              className="
                flex cursor-pointer items-center
                gap-[6px] rounded-[14px]
                border border-[#2a2a45]
                bg-[#1e1e32]
                px-[13px] py-[7px]
                text-xs font-medium
                text-[#a7a5b2]
                hover:text-white
              "
            >
              <img
                src={`${CLIP_ICON_PATH}/clip-filter.svg`}
                alt=""
              />

              Filter
            </button>

            {openMenu === "filter" && (
              <div
                className="
                  absolute right-0 top-full z-30
                  mt-2 w-48 overflow-hidden
                  rounded-xl border
                  border-[#2a2a45]
                  bg-[#1e1e32] p-1
                  shadow-xl
                "
              >
                {filterOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onFilterChange(option.value);
                      setOpenMenu(null);
                    }}
                    className="
                      flex w-full items-center
                      justify-between rounded-lg
                      px-3 py-2 text-left
                      text-xs text-[#a7a5b2]
                      hover:bg-[#2a2a45]
                      hover:text-white
                    "
                  >
                    {option.label}

                    {filter === option.value && (
                      <Check
                        size={14}
                        className="text-[#a855f7]"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort Dropdown */}

          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "sort"}
              onClick={() =>
                setOpenMenu(
                  openMenu === "sort"
                    ? null
                    : "sort"
                )
              }
              className="
                flex cursor-pointer items-center
                gap-[6px] rounded-[14px]
                border border-[#2a2a45]
                bg-[#1e1e32]
                px-[13px] py-[7px]
                text-xs font-medium
                text-[#a7a5b2]
                hover:text-white
              "
            >
              <img
                src={`${CLIP_ICON_PATH}/clip-sort.svg`}
                alt=""
              />

              Sort
            </button>

            {openMenu === "sort" && (
              <div
                className="
                  absolute right-0 top-full z-30
                  mt-2 w-48 overflow-hidden
                  rounded-xl border
                  border-[#2a2a45]
                  bg-[#1e1e32] p-1
                  shadow-xl
                "
              >
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onSortChange(option.value);
                      setOpenMenu(null);
                    }}
                    className="
                      flex w-full items-center
                      justify-between rounded-lg
                      px-3 py-2 text-left
                      text-xs text-[#a7a5b2]
                      hover:bg-[#2a2a45]
                      hover:text-white
                    "
                  >
                    {option.label}

                    {sort === option.value && (
                      <Check
                        size={14}
                        className="text-[#a855f7]"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
