
"use client";

import ClipsSearch from "./ClipsSearch";

import type {
  ClipFilter,
  ClipSort,
} from "./clips.types";

interface ClipsHeaderProps {
  search: string;
  filter: ClipFilter;
  sort: ClipSort;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: ClipFilter) => void;
  onSortChange: (value: ClipSort) => void;
}

export default function ClipsHeader({
  search,
  filter,
  sort,
  onSearchChange,
  onFilterChange,
  onSortChange,
}: ClipsHeaderProps) {
  return (
    <div
      className="
        flex w-full flex-col gap-4 pb-2
        xl:flex-row xl:items-center
        xl:justify-between
      "
    >
      <div className="flex shrink-0 flex-col gap-1">
        <h1
          className="
            text-[24px] font-bold
            leading-8 text-white
          "
        >
          Stock Clips
        </h1>

        <p
          className="
            text-[14px] leading-5
            text-[#a7a5b2]
          "
        >
          Browse public clips and videos
        </p>
      </div>

      <ClipsSearch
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
