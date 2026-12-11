
export type VideoStyleCategory = "popular" | "more";

export type VideoStyleId =
  | "cinematic"
  | "neon"
  | "abstract"
  | "retro"
  | "nature"
  | "glitch"
  | "minimal"
  | "dark"
  | "surreal"
  | "urban";

export interface VideoStyle {
  id: VideoStyleId;
  name: string;
  description: string;
  image: string;
  category: VideoStyleCategory;
}

export interface SelectedVideoStyle {
  id: VideoStyleId;
  name: string;
  selectedAt: string;
}
