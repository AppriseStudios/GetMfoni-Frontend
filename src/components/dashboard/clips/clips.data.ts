
import type {
  Clip,
  ClipGroup,
  ClipCategory,
  ClipFilter,
  ClipSort,
} from "./clips.types";

const createClip = (
  id: string,
  title: string,
  duration: string,
  category: ClipCategory,
  isPremium = false
): Clip => ({
  id,
  title,
  duration,
  category,
  image: `/images/clips/${id}.png`,
  isPremium,
});

export const clipGroups: ClipGroup[] = [
  {
    id: "cinematic",
    title: "Cinematic - Recommended for your style",
    clips: [
      createClip(
        "forest-trail",
        "Forest Trail",
        "3:12",
        "cinematic"
      ),
      createClip(
        "desert-sunset",
        "Desert Sunset",
        "2:08",
        "cinematic"
      ),
      createClip(
        "mountain-peak",
        "Mountain Peak",
        "2:45",
        "cinematic"
      ),
      createClip(
        "urban-streets",
        "Urban Streets",
        "1:50",
        "cinematic"
      ),
    ],
  },
  {
    id: "abstract",
    title: "Abstract & Experimental",
    clips: [
      createClip(
        "neon-grid",
        "Neon Grid",
        "2:20",
        "abstract"
      ),
      createClip(
        "particle-flow",
        "Particle Flow",
        "1:55",
        "abstract"
      ),
      createClip(
        "glitch-effect",
        "Glitch Effect",
        "2:10",
        "abstract"
      ),
      createClip(
        "light-trails",
        "Light Trails",
        "2:40",
        "abstract"
      ),
      createClip(
        "color-burst",
        "Color Burst",
        "1:30",
        "abstract"
      ),
      createClip(
        "kaleidoscope",
        "Kaleidoscope",
        "2:25",
        "abstract",
        true
      ),
    ],
  },
  {
    id: "nature",
    title: "Nature & Landscapes",
    clips: [
      createClip(
        "northern-lights",
        "Northern Lights",
        "3:00",
        "nature"
      ),
      createClip(
        "starfield",
        "Starfield",
        "2:50",
        "nature"
      ),
      createClip(
        "waterfall",
        "Waterfall",
        "2:15",
        "nature"
      ),
      createClip(
        "storm-clouds",
        "Storm Clouds",
        "2:35",
        "nature"
      ),
      createClip(
        "lake-reflection",
        "Lake Reflection",
        "2:05",
        "nature",
        true
      ),
      createClip(
        "sunrise",
        "Sunrise",
        "3:20",
        "nature",
        true
      ),
    ],
  },
];

export const clipFilters: {
  label: string;
  value: ClipFilter;
}[] = [
  { label: "All Clips", value: "all" },
  { label: "Free Clips", value: "free" },
  { label: "Premium Clips", value: "premium" },
  { label: "Cinematic", value: "cinematic" },
  { label: "Abstract & Experimental", value: "abstract" },
  { label: "Nature & Landscapes", value: "nature" },
];

export const clipSortOptions: {
  label: string;
  value: ClipSort;
}[] = [
  { label: "Default", value: "default" },
  { label: "Name (A-Z)", value: "name-asc" },
  { label: "Name (Z-A)", value: "name-desc" },
  { label: "Shortest Duration", value: "duration-asc" },
  { label: "Longest Duration", value: "duration-desc" },
];

export const durationToSeconds = (
  duration: string
): number => {
  const [minutes, seconds] = duration
    .split(":")
    .map(Number);

  return minutes * 60 + seconds;
};

export const gradientButton = `
  inline-flex items-center justify-center
  gap-2 rounded-full
  bg-[linear-gradient(90deg,#a855f7,#ec4899)]
  px-5 py-2.5 text-sm font-semibold
  text-white cursor-pointer
  transition-all duration-200
  hover:brightness-110
  active:scale-[0.98]
  disabled:cursor-not-allowed
  disabled:opacity-40
`;
