
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  CheckCircle2,
  X,
} from "lucide-react";

import ProjectsHeader from "@/components/dashboard/projects/ProjectsHeader";
import ProjectsFilter from "@/components/dashboard/projects/ProjectsFilter";
import ProjectsGrid from "@/components/dashboard/projects/ProjectsGrid";
import ProjectModal from "@/components/dashboard/projects/ProjectModal";

import {
  initialProjects,
} from "@/components/dashboard/projects/projects.data";

import type {
  Project,
  ProjectFilter,
  ProjectAction,
} from "@/components/dashboard/projects/projects.types";

const STORAGE_KEY = "getmfoni-projects";

interface ModalState {
  project: Project;
  mode: "view" | "rename" | "delete";
}

export default function ProjectsPage() {
  // =====================================
  // STATES
  // =====================================

  const [projects, setProjects] =
    useState<Project[]>(initialProjects);

  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("all");

  const [modal, setModal] =
    useState<ModalState | null>(null);

  const [notification, setNotification] =
    useState("");

  const [storageReady, setStorageReady] =
    useState(false);

  // =====================================
  // LOAD PROJECTS FROM LOCAL STORAGE
  // =====================================

  useEffect(() => {
    try {
      const storedProjects =
        localStorage.getItem(STORAGE_KEY);

      if (storedProjects) {
        const parsed = JSON.parse(storedProjects);

        if (Array.isArray(parsed)) {
          setProjects(parsed);
        }
      }
    } catch (error) {
      console.error(
        "Unable to load projects:",
        error
      );
    } finally {
      setStorageReady(true);
    }
  }, []);

  // =====================================
  // SAVE PROJECTS TO LOCAL STORAGE
  // =====================================

  useEffect(() => {
    if (!storageReady) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(projects)
      );
    } catch (error) {
      console.error(
        "Unable to save projects:",
        error
      );
    }
  }, [projects, storageReady]);

  // =====================================
  // NOTIFICATION TIMEOUT
  // =====================================

  useEffect(() => {
    if (!notification) return;

    const timeout = window.setTimeout(() => {
      setNotification("");
    }, 3500);

    return () => window.clearTimeout(timeout);
  }, [notification]);

  // =====================================
  // FILTER PROJECTS
  // =====================================

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") {
      return projects;
    }

    return projects.filter(
      (project) =>
        project.type === activeFilter
    );
  }, [projects, activeFilter]);

  // =====================================
  // CLOSE MODAL
  // =====================================

  const closeModal = useCallback(() => {
    setModal(null);
  }, []);

  // =====================================
  // PROJECT ACTIONS
  // =====================================

  const handleProjectAction = (
    action: ProjectAction,
    project: Project
  ) => {
    switch (action) {
      case "view":
        setModal({
          project,
          mode: "view",
        });
        break;

      case "rename":
        setModal({
          project,
          mode: "rename",
        });
        break;

      case "duplicate": {
        const duplicatedProject: Project = {
          ...project,
          id: crypto.randomUUID(),
          title: `${project.title} (Copy)`,
          status: "draft",
          progress: undefined,
          videoUrl: undefined,
        };

        setProjects((previous) => [
          duplicatedProject,
          ...previous,
        ]);

        setNotification(
          "Project duplicated successfully."
        );

        break;
      }

      case "delete":
        setModal({
          project,
          mode: "delete",
        });
        break;
    }
  };

  // =====================================
  // RENAME PROJECT
  // =====================================

  const handleRename = (
    id: string,
    title: string
  ) => {
    setProjects((previous) =>
      previous.map((project) =>
        project.id === id
          ? { ...project, title }
          : project
      )
    );

    setModal(null);

    setNotification(
      "Project renamed successfully."
    );
  };

  // =====================================
  // DELETE PROJECT
  // =====================================

  const handleDelete = (id: string) => {
    setProjects((previous) =>
      previous.filter(
        (project) => project.id !== id
      )
    );

    setModal(null);

    setNotification(
      "Project deleted successfully."
    );
  };

  return (
    <main
      className="
        flex min-h-[calc(100dvh-71px)]
        w-full min-w-0 flex-col
        gap-8 bg-[#12121f]
        px-4 py-7 text-white
        sm:px-6 xl:px-8
      "
    >
      {/* ==================================
          PAGE HEADER
      ================================== */}

      <ProjectsHeader />

      {/* ==================================
          RECENT PROJECTS SECTION
      ================================== */}

      <section
        className="
          flex w-full min-w-0
          flex-col gap-4
        "
      >
        {/* Category Filters */}

        <ProjectsFilter
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        {/* Projects Grid */}

        <ProjectsGrid
          projects={filteredProjects}
          onAction={handleProjectAction}
          onReset={() =>
            setActiveFilter("all")
          }
        />
      </section>

      {/* ==================================
          PROJECT MODALS
      ================================== */}

      {modal && (
        <ProjectModal
          key={`${modal.project.id}-${modal.mode}`}
          project={modal.project}
          mode={modal.mode}
          onClose={closeModal}
          onRename={handleRename}
          onDelete={handleDelete}
        />
      )}

      {/* ==================================
          SUCCESS NOTIFICATION
      ================================== */}

      {notification && (
        <div
          role="status"
          className="
            fixed bottom-5 right-4
            z-[120] flex max-w-[calc(100%-32px)]
            items-center gap-3
            rounded-xl border
            border-[#2a2a45]
            bg-[#1e1e32]
            px-4 py-3 text-sm
            text-white shadow-xl
            sm:bottom-6 sm:right-6
          "
        >
          <CheckCircle2
            size={20}
            className="shrink-0 text-[#22c55e]"
          />

          <span>{notification}</span>

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotification("")}
            className="
              ml-2 cursor-pointer
              text-[#a7a5b2]
              hover:text-white
            "
          >
            <X size={16} />
          </button>
        </div>
      )}
    </main>
  );
}
