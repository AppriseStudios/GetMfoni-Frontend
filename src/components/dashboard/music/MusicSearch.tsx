
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import MusicIcon from "./MusicIcon";

import {
  musicFilters,
  musicSortOptions,
} from "./music.data";

import type {
  MusicFilter,
  MusicSort,
} from "./music.types";

interface MusicSearchProps {
  search: string;
  filter: MusicFilter;
  sort: MusicSort;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: MusicFilter) => void;
  onSortChange: (value: MusicSort) => void;
}

export default function MusicSearch({
  search,
  filter,
  sort,
  onSearchChange,
  onFilterChange,
  onSortChange,
}: MusicSearchProps) {
  const [openMenu, setOpenMenu] =
    useState<"filter" | "sort" | null>(null);

  const containerRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (
      event: MouseEvent
    ) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(
          event.target as Node
        )
      ) {
        setOpenMenu(null);
      }
    };

    const handleEscape = (
      event: KeyboardEvent
    ) => {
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

  const controlButton = `
    flex shrink-0 cursor-pointer
    items-center justify-center gap-1.5
    rounded-[14px] border border-[#2a2a45]
    bg-[#1e1e32] px-3 py-1.5
    text-[12px] font-medium leading-4
    transition-colors hover:border-[#783bdb]
    hover:text-white
  `;

  const dropdownClass = `
    absolute right-0 top-full z-40 mt-2
    rounded-[12px] border border-[#2a2a45]
    bg-[#252538] p-1.5 shadow-xl
  `;

  return (
    <div
      ref={containerRef}
      className="
        flex w-full min-w-0 max-w-[600px]
        items-center gap-2 rounded-[50px]
        border border-[#2a2a45]
        bg-[#1e1e32] px-3 py-2
        sm:gap-3 sm:px-4 sm:py-2.5
        xl:w-[580px]
      "
    >
      {/* Search Icon */}

      <MusicIcon
        name="search.svg"
        size={16}
      />

      {/* Search Input */}

      <input
        type="search"
        aria-label="Search stock audios"
        placeholder="Search..."
        value={search}
        onChange={(event) =>
          onSearchChange(event.target.value)
        }
        className="
          min-w-0 flex-1 bg-transparent
          text-[14px] leading-5 text-white
          outline-none
          placeholder:text-[#a7a5b2]
        "
      />

      <div className="flex shrink-0 items-center gap-2">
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
            className={`
              ${controlButton}
              ${
                filter !== "All"
                  ? "border-[#783bdb] text-[#c084fc]"
                  : "text-[#a7a5b2]"
              }
            `}
          >
            <MusicIcon
              name="filter.svg"
              size={12}
            />

            Filter
          </button>

          {openMenu === "filter" && (
            <div
              className={`${dropdownClass} w-[180px]`}
            >
              {musicFilters.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={
                    filter === item.value
                  }
                  onClick={() => {
                    onFilterChange(item.value);
                    setOpenMenu(null);
                  }}
                  className={`
                    block w-full cursor-pointer
                    rounded-lg px-3 py-2.5
                    text-left text-[13px]
                    ${
                      filter === item.value
                        ? "bg-[#783bdb]/20 text-[#c084fc]"
                        : "text-[#a7a5b2] hover:bg-[#35354d] hover:text-white"
                    }
                  `}
                >
                  {item.label}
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
            className={`
              ${controlButton}
              ${
                sort !== "Default"
                  ? "border-[#783bdb] text-[#c084fc]"
                  : "text-[#a7a5b2]"
              }
            `}
          >
            <MusicIcon
              name="sort.svg"
              size={12}
            />

            Sort
          </button>

          {openMenu === "sort" && (
            <div
              className={`${dropdownClass} w-[190px]`}
            >
              {musicSortOptions.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={
                    sort === item.value
                  }
                  onClick={() => {
                    onSortChange(item.value);
                    setOpenMenu(null);
                  }}
                  className={`
                    block w-full cursor-pointer
                    rounded-lg px-3 py-2.5
                    text-left text-[13px]
                    ${
                      sort === item.value
                        ? "bg-[#783bdb]/20 text-[#c084fc]"
                        : "text-[#a7a5b2] hover:bg-[#35354d] hover:text-white"
                    }
                  `}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
