
import type {
  EditorTool,
  MediaClip,
  TimelineClip,
  TextLayer,
  Adjustments,
  AdjustmentKey,
} from "./editor.types";

export const EDITOR_IMAGE_PATH = "/images/editor";

export const EDITOR_ICON_PATH = "/icons/editor";

export const EDITOR_STORAGE_KEY =
  "getmfoni-editor-draft";

export const PROJECT_DURATION = 207;

export const editorTools: {
  label: EditorTool;
  icon: string;
}[] = [
  { label: "Media", icon: "media.svg" },
  { label: "Text", icon: "text.svg" },
  { label: "Filters", icon: "filters.svg" },
  { label: "Effects", icon: "effects.svg" },
  { label: "Transitions", icon: "transitions.svg" },
  { label: "Resize", icon: "resize.svg" },
  { label: "Audio", icon: "audio.svg" },
];

export const mediaClips: MediaClip[] = [
  {
    id: "clip-1",
    name: "Midnight Drive",
    image: `${EDITOR_IMAGE_PATH}/midnight-drive.png`,
    duration: 8,
  },
  {
    id: "clip-2",
    name: "Red Moon",
    image: `${EDITOR_IMAGE_PATH}/red-moon.png`,
    duration: 6,
  },
  {
    id: "clip-3",
    name: "Dark Portrait",
    image: `${EDITOR_IMAGE_PATH}/dark-portrait.png`,
    duration: 7,
  },
  {
    id: "clip-4",
    name: "Abstract Gold",
    image: `${EDITOR_IMAGE_PATH}/abstract-gold.png`,
    duration: 5,
  },
  {
    id: "clip-5",
    name: "Neon Room",
    image: `${EDITOR_IMAGE_PATH}/neon-room.png`,
    duration: 6,
  },
  {
    id: "clip-6",
    name: "Night City",
    image: `${EDITOR_IMAGE_PATH}/night-city.png`,
    duration: 4,
  },
];

export const initialTimelineClips: TimelineClip[] = [
  { ...mediaClips[0], timelineId: "timeline-1", start: 0, length: 52 },
  { ...mediaClips[1], timelineId: "timeline-2", start: 52, length: 35 },
  { ...mediaClips[2], timelineId: "timeline-3", start: 87, length: 35 },
  { ...mediaClips[4], timelineId: "timeline-4", start: 122, length: 35 },
  { ...mediaClips[5], timelineId: "timeline-5", start: 157, length: 50 },
];

export const initialTextLayers: TextLayer[] = [
  {
    id: "text-1",
    text: "Midnight Drive",
    start: 0,
    duration: 58,
  },
  {
    id: "text-2",
    text: "Official Music Video",
    start: 120,
    duration: 87,
  },
];

export const initialAdjustments: Adjustments = {
  brightness: 12,
  contrast: 18,
  saturation: 24,
  hue: 0,
  vignette: 30,
  sharpness: 10,
};

export const adjustmentControls: {
  key: AdjustmentKey;
  label: string;
  icon: string;
}[] = [
  {
    key: "brightness",
    label: "Brightness",
    icon: "brightness.svg",
  },
  {
    key: "contrast",
    label: "Contrast",
    icon: "contrast.svg",
  },
  {
    key: "saturation",
    label: "Saturation",
    icon: "saturation.svg",
  },
  {
    key: "hue",
    label: "Hue",
    icon: "hue.svg",
  },
  {
    key: "vignette",
    label: "Vignette",
    icon: "vignette.svg",
  },
  {
    key: "sharpness",
    label: "Sharpness",
    icon: "sharpness.svg",
  },
];

export function formatTime(seconds: number) {
  const value = Math.max(0, Math.floor(seconds));

  const minutes = Math.floor(value / 60);
  const remaining = value % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remaining
  ).padStart(2, "0")}`;
}
