
"use client";

import MusicSearch from "./MusicSearch";

import type {
  MusicFilter,
  MusicSort,
} from "./music.types";

interface MusicHeaderProps {
  search: string;
  filter: MusicFilter;
  sort: MusicSort;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: MusicFilter) => void;
  onSortChange: (value: MusicSort) => void;
}

export default function MusicHeader({
  search,
  filter,
  sort,
  onSearchChange,
  onFilterChange,
  onSortChange,
}: MusicHeaderProps) {
  return (
    <div
      className="
        flex w-full flex-col gap-5 pb-2
        xl:flex-row xl:items-center
        xl:justify-between
      "
    >
      {/* Page Heading */}

      <div className="flex shrink-0 flex-col gap-1">
        <h1
          className="
            text-[24px] font-bold
            leading-8 text-white
          "
        >
          Stock Audios
        </h1>

        <p
          className="
            text-[14px] leading-5
            text-[#a7a5b2]
          "
        >
          Browse public audio and music
        </p>
      </div>

      {/* Search, Filter and Sort */}

      <MusicSearch
        search={search}
        filter={filter}
        sort={sort}
        onSearchChange={onSearchChange}
        onFilterChange={onFilterChange}
        onSortChange={onSortChange}
      />
    </div>
  );
}
