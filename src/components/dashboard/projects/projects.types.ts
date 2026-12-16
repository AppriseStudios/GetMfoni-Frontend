import type { OrderStatus } from "@/types";

/** "draft" is a track with no video ordered yet. Every other project is an order. */
export type ProjectStatus = "draft" | Exclude<OrderStatus, "cancelled">;

export type ProjectFilter = "all" | "draft" | "unpaid" | "rendering" | "completed";

export type ProjectAction = "view" | "create" | "rename" | "delete";

export interface Project {
  id: string;
  trackId: string;
  title: string;
  artistName: string;
  /** "Video style" for an order, or a short description of a draft. */
  subtitle: string;
  status: ProjectStatus;
  progress: number;
  image: string;
  ratio: string | null;
  href: string;
  createdAt: string;
}

export interface ProjectFilterItem {
  label: string;
  value: ProjectFilter;
  icon: string;
}
