
export type ProjectType =
  | "music-video"
  | "lyric-video"
  | "canvas"
  | "album-motion";

export type ProjectStatus =
  | "rendered"
  | "rendering"
  | "completed"
  | "draft";

export type ProjectFilter = "all" | ProjectType;

export type ProjectAction =
  | "view"
  | "rename"
  | "duplicate"
  | "delete";

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  status: ProjectStatus;
  duration: string;
  image: string;
  progress?: number;
  videoUrl?: string;
}

export interface ProjectFilterItem {
  label: string;
  value: ProjectFilter;
  icon: string;
}
