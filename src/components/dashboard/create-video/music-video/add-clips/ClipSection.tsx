
"use client";

import ClipCard from "./ClipCard";
import type { VideoClip } from "./clips.types";

interface ClipSectionProps {
  title: string;
  clips: VideoClip[];
  selectedClips: string[];
  onSelect: (id: string) => void;
  onLockedClick: (clip: VideoClip) => void;
}

export default function ClipSection({
  title,
  clips,
  selectedClips,
  onSelect,
  onLockedClick,
}: ClipSectionProps) {
  if (clips.length === 0) {
    return null;
  }

  return (
    <section className="flex w-full flex-col gap-3">
      <h2
        className="
          text-sm font-semibold
          leading-5 text-white
        "
      >
        {title}
      </h2>

      <div
        className="
          grid w-full grid-cols-2
          items-stretch gap-3
          sm:grid-cols-3
          lg:grid-cols-4
          xl:grid-cols-6
        "
      >
        {clips.map((clip) => (
          <ClipCard
            key={clip.id}
            clip={clip}
            isSelected={selectedClips.includes(
              clip.id
            )}
            onSelect={onSelect}
            onLockedClick={onLockedClick}
          />
        ))}
      </div>
    </section>
  );
}
