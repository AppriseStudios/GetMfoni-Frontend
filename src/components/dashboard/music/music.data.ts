
import type {
  MusicFilter,
  MusicSort,
} from "./music.types";

export const musicFilters: {
  label: string;
  value: MusicFilter;
}[] = [
  { label: "All Audios", value: "All" },
  { label: "Recently Added", value: "Recent" },
  { label: "Favorites", value: "Favorites" },
];

export const musicSortOptions: {
  label: string;
  value: MusicSort;
}[] = [
  { label: "Default", value: "Default" },
  { label: "Newest First", value: "Newest" },
  { label: "Oldest First", value: "Oldest" },
  { label: "Name (A-Z)", value: "NameAZ" },
  { label: "Name (Z-A)", value: "NameZA" },
  {
    label: "Size (Smallest First)",
    value: "SizeAscending",
  },
  {
    label: "Size (Largest First)",
    value: "SizeDescending",
  },
];

export const gradientButton = `
  inline-flex items-center justify-center gap-2
  rounded-full
  bg-[linear-gradient(90deg,#a855f7,#ec4899)]
  px-5 py-2.5 text-sm font-semibold text-white
  cursor-pointer transition-all duration-200
  hover:brightness-110 active:scale-[0.98]
  disabled:cursor-not-allowed disabled:opacity-40
`;
