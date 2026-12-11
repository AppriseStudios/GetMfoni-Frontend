
"use client";

import { useState } from "react";
import DashboardHomeSidebar from "@/components/dashboard/home/DashboardHomeSidebar";
import DashboardHomeHeader from "@/components/dashboard/home/DashboardHomeHeader";
import DashboardHomeContent from "@/components/dashboard/home/DashboardHomeContent";
import DashboardHomeDialogs from "@/components/dashboard/home/DashboardHomeDialogs";
import { videoFormats, initialProjects } from "@/components/dashboard/home/dashboard-home.data";

// ========================================
// DASHBOARD DATA
// ========================================

// ========================================
// DASHBOARD PAGE
// ========================================

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [activeFilter, setActiveFilter] =
    useState("All Projects");

  const [searchQuery, setSearchQuery] = useState("");

  const [projects, setProjects] = useState(initialProjects);

  const [activeMenu, setActiveMenu] =
    useState<number | null>(null);

  const [showHowItWorks, setShowHowItWorks] =
    useState(false);

  const [renamingId, setRenamingId] =
    useState<number | null>(null);

  const [renameValue, setRenameValue] = useState("");

  const [deleteId, setDeleteId] =
    useState<number | null>(null);

  const credits = 12;

  // Filter recent projects
  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeFilter === "All Projects" ||
      project.category === activeFilter;

    const matchesSearch =
      `${project.title} ${project.type} ${project.status}`
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const filteredFormats = videoFormats.filter((format) =>
    `${format.title} ${format.description}`
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
  );

  const handleRename = () => {
    if (!renameValue.trim() || renamingId === null) return;

    setProjects((previous) =>
      previous.map((project) =>
        project.id === renamingId
          ? { ...project, title: renameValue.trim() }
          : project
      )
    );

    setRenamingId(null);
    setRenameValue("");
  };

  const handleDelete = () => {
    if (deleteId === null) return;

    setProjects((previous) =>
      previous.filter((project) => project.id !== deleteId)
    );

    setDeleteId(null);
  };

  return (
    <div className="min-h-dvh w-full bg-[#12121f] text-white">

      <DashboardHomeSidebar
        isOpen={sidebarOpen}
        credits={credits}
        onClose={() => setSidebarOpen(false)}
      />

      {/* ========================================
          MAIN DASHBOARD AREA
      ======================================== */}

      <div className="min-w-0 lg:ml-[220px]">

        {/* ========================================
            TOP HEADER
        ======================================== */}

        <DashboardHomeHeader
          sidebarOpen={sidebarOpen}
          onOpenSidebar={() => setSidebarOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          credits={credits}
        />

        {/* ========================================
            MAIN CONTENT
        ======================================== */}

        <DashboardHomeContent
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filteredFormats={filteredFormats}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          filteredProjects={filteredProjects}
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
          onShowHowItWorks={() => setShowHowItWorks(true)}
          onClearFilters={() => {
            setActiveFilter("All Projects");
            setSearchQuery("");
          }}
          onRename={(project) => {
            setRenamingId(project.id);
            setRenameValue(project.title);
            setActiveMenu(null);
          }}
          onDelete={(id) => {
            setDeleteId(id);
            setActiveMenu(null);
          }}
        />
      </div>

      <DashboardHomeDialogs
        showHowItWorks={showHowItWorks}
        setShowHowItWorks={setShowHowItWorks}
        renamingId={renamingId}
        setRenamingId={setRenamingId}
        renameValue={renameValue}
        setRenameValue={setRenameValue}
        handleRename={handleRename}
        deleteId={deleteId}
        setDeleteId={setDeleteId}
        handleDelete={handleDelete}
      />
    </div>
  );
}
