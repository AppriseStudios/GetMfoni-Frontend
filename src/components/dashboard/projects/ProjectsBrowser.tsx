"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import ProjectModal from "@/components/dashboard/projects/ProjectModal";
import ProjectsFilter from "@/components/dashboard/projects/ProjectsFilter";
import ProjectsGrid from "@/components/dashboard/projects/ProjectsGrid";
import {
  createVideoHref,
  matchesFilter,
  toProjects,
} from "@/components/dashboard/projects/projects.data";
import type {
  Project,
  ProjectAction,
  ProjectFilter,
} from "@/components/dashboard/projects/projects.types";
import { ErrorBox, LoadingBox, Toast } from "@/components/ui/Feedback";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";

async function loadProjects() {
  const [tracks, orders] = await Promise.all([api.tracks(), api.orders()]);
  return toProjects(tracks, orders);
}

/** The project list with its filters and actions, used on the dashboard and the projects page. */
export default function ProjectsBrowser({
  search = "",
  limit,
}: {
  search?: string;
  limit?: number;
}) {
  const router = useRouter();
  const { data: projects, error, reload } = useApi("projects", loadProjects, (list) =>
    list.some((project) => project.status === "rendering" || project.status === "paid")
      ? 15_000
      : null,
  );
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [modal, setModal] = useState<{ project: Project; mode: "rename" | "delete" } | null>(null);
  const [notification, setNotification] = useState("");

  const closeModal = useCallback(() => setModal(null), []);
  const dismiss = useCallback(() => setNotification(""), []);

  const query = search.trim().toLowerCase();
  const visible = (projects ?? [])
    .filter(
      (project) =>
        matchesFilter(project, filter) &&
        `${project.title} ${project.artistName} ${project.subtitle}`.toLowerCase().includes(query),
    )
    .slice(0, limit);

  const handleAction = (action: ProjectAction, project: Project) => {
    if (action === "view") router.push(project.href);
    else if (action === "create") router.push(createVideoHref(project.trackId));
    else setModal({ project, mode: action });
  };

  const finish = (message: string) => {
    setModal(null);
    setNotification(message);
    reload();
  };

  return (
    <section className="flex w-full min-w-0 flex-col gap-4">
      <ProjectsFilter activeFilter={filter} onFilterChange={setFilter} />

      {projects ? (
        <ProjectsGrid
          projects={visible}
          isEmpty={projects.length === 0}
          onAction={handleAction}
          onReset={() => setFilter("all")}
        />
      ) : error ? (
        <ErrorBox error={error} onRetry={reload} />
      ) : (
        <LoadingBox label="Loading your projects..." />
      )}

      {modal && (
        <ProjectModal
          key={`${modal.project.id}-${modal.mode}`}
          project={modal.project}
          mode={modal.mode}
          onClose={closeModal}
          onRename={async (title) => {
            await api.renameTrack(modal.project.trackId, title);
            finish("Project renamed.");
          }}
          onDelete={async () => {
            await (modal.project.status === "draft"
              ? api.deleteTrack(modal.project.trackId)
              : api.deleteOrder(modal.project.id));
            finish("Project deleted.");
          }}
        />
      )}

      <Toast message={notification} onDismiss={dismiss} />
    </section>
  );
}
