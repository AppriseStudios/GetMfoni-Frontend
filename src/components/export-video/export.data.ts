
import type {
  ExportConfig,
  ExportProject,
  ExportFormat,
  ExportResolution,
  ExportAspectRatio,
  ExportQuality,
} from "./export.types";

export const EXPORT_ICON_PATH = "/icons/export-video";

export const EXPORT_CREDITS = 3;

export const AVAILABLE_CREDITS = 12;

export const DEFAULT_EXPORT_CONFIG: ExportConfig = {
  format: "MP4",
  resolution: "Full HD",
  aspectRatio: "16:9",
  quality: "High",
};

export const DEFAULT_PROJECT: ExportProject = {
  id: "midnight-drive",
  title: "Midnight Drive",
  type: "Music Video",
  duration: 207,
  thumbnail: "/images/editor/midnight-drive.png",
  resolution: "1920 × 1080",
  saved: true,
};

export const formatOptions: ExportFormat[] = [
  "MP4",
  "MOV",
  "GIF",
];

export const resolutionOptions: {
  value: ExportResolution;
  dimensions: string;
  pro?: boolean;
}[] = [
  {
    value: "4K",
    dimensions: "3840 × 2160",
    pro: true,
  },
  {
    value: "Full HD",
    dimensions: "1920 × 1080",
  },
  {
    value: "HD",
    dimensions: "1280 × 720",
  },
];

export const aspectRatioOptions: {
  value: ExportAspectRatio;
  icon: string;
}[] = [
  { value: "16:9", icon: "landscape.svg" },
  { value: "9:16", icon: "portrait.svg" },
  { value: "1:1", icon: "square.svg" },
  { value: "4:5", icon: "vertical.svg" },
];

export const qualityOptions: {
  value: ExportQuality;
  description: string;
}[] = [
  {
    value: "High",
    description: "Best quality, larger file",
  },
  {
    value: "Standard",
    description: "Balanced quality and size",
  },
  {
    value: "Web",
    description: "Faster export, smaller file",
  },
];

export function formatTime(seconds: number) {
  const time = Math.max(0, Math.floor(seconds));

  return `${String(Math.floor(time / 60)).padStart(
    2,
    "0"
  )}:${String(time % 60).padStart(2, "0")}`;
}
