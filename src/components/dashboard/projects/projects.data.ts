
import type {
  Project,
  ProjectType,
  ProjectStatus,
  ProjectFilterItem,
} from "./projects.types";

export const initialProjects: Project[] = [
  {
    id: "eclipse",
    title: "Eclipse",
    type: "music-video",
    status: "rendered",
    duration: "03:27",
    image: "/images/projects/eclipse.png",
  },
  {
    id: "safe-house",
    title: "Safe House",
    type: "lyric-video",
    status: "rendering",
    duration: "02:58",
    progress: 72,
    image: "/images/projects/safe-house.png",
  },
  {
    id: "midnight-drive",
    title: "Midnight Drive",
    type: "canvas",
    status: "completed",
    duration: "00:08",
    image: "/images/projects/midnight-drive.png",
  },
  {
    id: "nova",
    title: "Nova",
    type: "album-motion",
    status: "draft",
    duration: "00:15",
    image: "/images/projects/nova.png",
  },
  {
    id: "out-of-time",
    title: "Out of Time",
    type: "music-video",
    status: "draft",
    duration: "03:11",
    image: "/images/projects/out-of-time.png",
  },
];

export const projectFilters: ProjectFilterItem[] = [
  {
    label: "All Projects",
    value: "all",
    icon: "all.svg",
  },
  {
    label: "Music Video",
    value: "music-video",
    icon: "music.svg",
  },
  {
    label: "Lyric Video",
    value: "lyric-video",
    icon: "lyric.svg",
  },
  {
    label: "Canvas",
    value: "canvas",
    icon: "canvas.svg",
  },
  {
    label: "Album Motion",
    value: "album-motion",
    icon: "album.svg",
  },
];

export const projectTypeLabels: Record<
  ProjectType,
  string
> = {
  "music-video": "Music Video",
  "lyric-video": "Lyric Video",
  canvas: "Spotify Canvas",
  "album-motion": "Album Motion",
};

export const projectStatusLabels: Record<
  ProjectStatus,
  string
> = {
  rendered: "Rendered",
  rendering: "Rendering",
  completed: "Completed",
  draft: "Draft",
};

export const projectStatusColors: Record<
  ProjectStatus,
  string
> = {
  rendered: "#22c55e",
  rendering: "#eab308",
  completed: "#22c55e",
  draft: "#6b7280",
};

export function getProjectStatus(project: Project) {
  if (
    project.status === "rendering" &&
    project.progress !== undefined
  ) {
    return `Rendering (${project.progress}%)`;
  }

  return projectStatusLabels[project.status];
}

export const primaryButton = `
  inline-flex shrink-0 cursor-pointer
  items-center justify-center gap-2
  rounded-full px-5 py-2.5
  bg-[linear-gradient(90deg,#a855f7,#ec4899)]
  text-[14px] font-semibold leading-5
  text-white transition-all duration-200
  hover:brightness-110 active:scale-[0.98]
  disabled:cursor-not-allowed
  disabled:opacity-50
`;
