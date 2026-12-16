import { mediaUrl } from "@/lib/api";
import { formatRatio } from "@/lib/format";
import type { Order, Track } from "@/types";
import type {
  Project,
  ProjectFilter,
  ProjectFilterItem,
  ProjectStatus,
} from "./projects.types";

export const PLACEHOLDER_IMAGE = "/images/music/audio-thumbnail.png";

export const projectFilters: ProjectFilterItem[] = [
  { label: "All Projects", value: "all", icon: "all.svg" },
  { label: "Drafts", value: "draft", icon: "lyric.svg" },
  { label: "Awaiting Payment", value: "unpaid", icon: "canvas.svg" },
  { label: "Rendering", value: "rendering", icon: "music.svg" },
  { label: "Completed", value: "completed", icon: "album.svg" },
];

const filterStatuses: Record<Exclude<ProjectFilter, "all">, ProjectStatus[]> = {
  draft: ["draft"],
  unpaid: ["pending_payment"],
  rendering: ["paid", "rendering"],
  completed: ["completed"],
};

export function matchesFilter(project: Project, filter: ProjectFilter) {
  return filter === "all" || filterStatuses[filter].includes(project.status);
}

export const projectStatusColors: Record<ProjectStatus, string> = {
  draft: "#6b7280",
  pending_payment: "#38bdf8",
  paid: "#eab308",
  rendering: "#eab308",
  completed: "#22c55e",
  failed: "#ef4444",
};

const statusLabels: Record<ProjectStatus, string> = {
  draft: "Draft",
  pending_payment: "Awaiting payment",
  paid: "Starting render",
  rendering: "Rendering",
  completed: "Completed",
  failed: "Failed",
};

export function getProjectStatus(project: Pick<Project, "status" | "progress">) {
  return project.status === "rendering"
    ? `Rendering (${project.progress}%)`
    : statusLabels[project.status];
}

/** Orders, plus the tracks that have no order yet, newest first. */
export function toProjects(tracks: Track[], orders: Order[]): Project[] {
  // A cancelled order leaves nothing to open, so its track counts as a draft again.
  const live = orders.filter((order) => order.status !== "cancelled");
  const ordered = new Set(live.map((order) => order.track_id));

  return [
    ...live.map((order) => ({
      id: order.id,
      trackId: order.track_id,
      title: order.track_name,
      artistName: order.artist_name,
      subtitle: order.style_title,
      status: order.status as ProjectStatus,
      progress: order.progress,
      image: order.artwork_url ? mediaUrl(order.artwork_url) : PLACEHOLDER_IMAGE,
      ratio: formatRatio(order.aspect_ratio),
      href: `/dashboard/projects/${order.id}`,
      createdAt: order.created_at,
    })),
    ...tracks
      .filter((track) => !ordered.has(track.id))
      .map((track) => ({
        id: track.id,
        trackId: track.id,
        title: track.name,
        artistName: track.artist_name,
        subtitle: "Music Video",
        status: "draft" as const,
        progress: 0,
        image: track.artwork_url ? mediaUrl(track.artwork_url) : PLACEHOLDER_IMAGE,
        ratio: null,
        href: createVideoHref(track.id),
        createdAt: track.created_at,
      })),
  ].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createVideoHref(trackId: string) {
  return `/dashboard/create-video/music-video/choose-style?trackId=${encodeURIComponent(trackId)}`;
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
