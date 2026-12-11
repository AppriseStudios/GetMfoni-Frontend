
"use client";

import ClipCard from "./ClipCard";

import type {
  Clip,
  ClipGroup,
} from "./clips.types";

interface ClipsSectionProps {
  group: ClipGroup;
  onSelect: (clip: Clip) => void;
  hasPremiumAccess?: boolean;
}

export default function ClipsSection({
  group,
  onSelect,
  hasPremiumAccess = false,
}: ClipsSectionProps) {
  if (group.clips.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby={`category-${group.id}`}
      className="flex w-full flex-col gap-3"
    >
      {/* Category Title */}

      <h2
        id={`category-${group.id}`}
        className="
          text-[14px] font-semibold
          leading-5 text-white
        "
      >
        {group.title}
      </h2>

      {/* Responsive Clips Grid */}

      <div
        className="
          grid w-full grid-cols-2
          gap-3 sm:grid-cols-3
          lg:grid-cols-4
          min-[1400px]:grid-cols-6
        "
      >
        {group.clips.map((clip) => (
          <ClipCard
            key={clip.id}
            clip={clip}
            onSelect={onSelect}
            hasPremiumAccess={hasPremiumAccess}
          />
        ))}
      </div>
    </section>
  );
}
