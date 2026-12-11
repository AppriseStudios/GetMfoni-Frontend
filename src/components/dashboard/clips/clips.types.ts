
export type ClipCategory =
  | "cinematic"
  | "abstract"
  | "nature";

export interface Clip {
  id: string;
  title: string;
  duration: string;
  image: string;
  category: ClipCategory;
  isPremium: boolean;
  videoUrl?: string;
}

export interface ClipGroup {
  id: ClipCategory;
  title: string;
  clips: Clip[];
}

export type ClipFilter =
  | "all"
  | "free"
  | "premium"
  | ClipCategory;

export type ClipSort =
  | "default"
  | "name-asc"
  | "name-desc"
  | "duration-asc"
  | "duration-desc";
