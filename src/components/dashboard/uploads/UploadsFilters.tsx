
"use client";

import UploadIcon from "./UploadIcon";
import { uploadFilters } from "./uploads.data";
import type { FilterType } from "./uploads.types";

interface UploadsFiltersProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export default function UploadsFilters({
  activeFilter,
  onFilterChange,
}: UploadsFiltersProps) {
  return (
    <div
      className="
        mb-6 mt-8 flex flex-wrap items-center
        gap-2 border-b border-[#2a2a45] pb-4
      "
    >
      {uploadFilters.map((filter) => {
        const isActive =
          activeFilter === filter.name;

        return (
          <button
            key={filter.name}
            type="button"
            aria-pressed={isActive}
            onClick={() =>
              onFilterChange(filter.name)
            }
            className={`
              flex cursor-pointer items-center
              gap-1.5 rounded-full px-3 py-1.5
              text-[12px] font-medium leading-4
              transition-all duration-200
              ${
                isActive
                  ? "bg-[linear-gradient(90deg,#a855f7,#7c3aed)] text-white"
                  : "text-[#a7a5b2] hover:bg-[#1e1e32] hover:text-white"
              }
            `}
          >
            <UploadIcon
              name={filter.icon}
              size={12}
              className={
                isActive
                  ? "brightness-0 invert"
                  : ""
              }
            />

            {filter.name}
          </button>
        );
      })}
    </div>
  );
}
