
export type EditorTool =
  | "Media"
  | "Text"
  | "Filters"
  | "Effects"
  | "Transitions"
  | "Resize"
  | "Audio";

export type MediaTab =
  | "Library"
  | "Uploads"
  | "My Clips";

export type AdjustmentTab =
  | "Adjustments"
  | "Color";

export type AspectRatio =
  | "16:9"
  | "9:16"
  | "1:1"
  | "4:5";

export interface MediaClip {
  id: string;
  name: string;
  image: string;
  duration: number;
  videoUrl?: string;
}

export interface TimelineClip extends MediaClip {
  timelineId: string;
  start: number;
  length: number;
  sourceOffset?: number;
  speed?: number;
  reversed?: boolean;
}

export interface TextLayer {
  id: string;
  text: string;
  start: number;
  duration: number;
}

export interface Adjustments {
  brightness: number;
  contrast: number;
  saturation: number;
  hue: number;
  vignette: number;
  sharpness: number;
}

export type AdjustmentKey = keyof Adjustments;

export interface EditorDraft {
  title: string;
  clips: TimelineClip[];
  textLayers: TextLayer[];
  adjustments: Adjustments;
  aspectRatio: AspectRatio;
  duration: number;
}
