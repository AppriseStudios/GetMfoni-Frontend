
export type ExportFormat = "MP4" | "MOV" | "GIF";

export type ExportResolution = "4K" | "Full HD" | "HD";

export type ExportAspectRatio =
  | "16:9"
  | "9:16"
  | "1:1"
  | "4:5";

export type ExportQuality =
  | "High"
  | "Standard"
  | "Web";

export interface ExportConfig {
  format: ExportFormat;
  resolution: ExportResolution;
  aspectRatio: ExportAspectRatio;
  quality: ExportQuality;
}

export interface ExportProject {
  id: string;
  title: string;
  type: string;
  duration: number;
  thumbnail: string;
  videoUrl?: string;
  resolution: string;
  saved: boolean;
}

export interface ExportRequest {
  projectId: string;
  title: string;
  settings: ExportConfig;
}
