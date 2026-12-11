
"use client";

import VideoStyleCard from "./VideoStyleCard";

import type {
  VideoStyle,
  VideoStyleId,
} from "./video-style.types";

interface VideoStyleSectionProps {
  title: string;
  styles: VideoStyle[];
  selectedStyle: VideoStyleId;
  onSelect: (id: VideoStyleId) => void;
}

export default function VideoStyleSection({
  title,
  styles,
  selectedStyle,
  onSelect,
}: VideoStyleSectionProps) {
  return (
    <section className="flex w-full flex-col gap-4">
      {/* Section Heading */}

      <h2
        className="
          text-sm font-semibold
          leading-5 text-white
        "
      >
        {title}
      </h2>

      {/* Responsive Style Grid */}

      <div
        className="
          grid w-full grid-cols-2
          items-stretch gap-3
          sm:grid-cols-3 sm:gap-4
          lg:grid-cols-4
          xl:grid-cols-5
        "
      >
        {styles.map((style) => (
          <VideoStyleCard
            key={style.id}
            style={style}
            isSelected={selectedStyle === style.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
