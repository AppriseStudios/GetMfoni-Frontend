
export interface MusicTrack {
  id: string;
  name: string;
  type: "Audio";
  size: string;
  sizeBytes: number;
  date: string;
  createdAt: string;
  image: string;
  audioUrl: string;
}

export type MusicFilter =
  | "All"
  | "Recent"
  | "Favorites";

export type MusicSort =
  | "Default"
  | "Newest"
  | "Oldest"
  | "NameAZ"
  | "NameZA"
  | "SizeAscending"
  | "SizeDescending";
