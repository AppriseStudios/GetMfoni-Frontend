
export type ClipCategory =
  | "cinematic"
  | "abstract"
  | "nature";

export type ClipTab =
  | "stock"
  | "uploads";

export type ClipFilter =
  | "all"
  | "available"
  | "selected"
  | "premium";

export type ClipSort =
  | "default"
  | "name-asc"
  | "name-desc"
  | "duration-asc"
  | "duration-desc";

export interface VideoClip {
  id: string;
  name: string;
  duration: string;
  image: string;
  category: ClipCategory;
  isPremium: boolean;
}

export interface UploadedClip {
  id: string;
  name: string;
  duration: string;
  url: string;
  file: File;
}

export interface ClipGroup {
  id: ClipCategory;
  title: string;
}

export interface SelectedClip {
  id: string;
  name: string;
  duration: string;
  image: string;
  source: "stock" | "upload";
}
