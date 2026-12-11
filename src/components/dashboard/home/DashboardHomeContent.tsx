"use client";

import type { Dispatch, SetStateAction } from "react";
import type {
  DashboardProject,
  DashboardVideoFormat,
} from "@/components/dashboard/home/dashboard-home.data";
import DashboardIcon from "@/components/dashboard/home/DashboardIcon";
import DashboardWelcomeSection from "@/components/dashboard/home/DashboardWelcomeSection";
import DashboardVideoFormats from "@/components/dashboard/home/DashboardVideoFormats";
import DashboardRecentProjects from "@/components/dashboard/home/DashboardRecentProjects";

export default function DashboardHomeContent({
  searchQuery, onSearchChange, filteredFormats, activeFilter,
  setActiveFilter, filteredProjects, activeMenu, setActiveMenu,
  onShowHowItWorks, onClearFilters, onRename, onDelete,
}: {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filteredFormats: DashboardVideoFormat[];
  activeFilter: string;
  setActiveFilter: Dispatch<SetStateAction<string>>;
  filteredProjects: DashboardProject[];
  activeMenu: number | null;
  setActiveMenu: Dispatch<SetStateAction<number | null>>;
  onShowHowItWorks: () => void;
  onClearFilters: () => void;
  onRename: (project: DashboardProject) => void;
  onDelete: (id: number) => void;
}) {
  return (
        <main
          className="
            flex w-full min-w-0 flex-col gap-8
            px-4 py-6
            sm:px-6
            xl:px-8 xl:py-7
          "
        >
          {/* Mobile Search */}
          <div
            className="
              flex h-[44px] items-center gap-3
              rounded-[12px] border border-[#2a2a45]
              bg-[#1e1e32] px-4
              focus-within:border-[#783bdb]
              md:hidden
            "
          >
            <DashboardIcon name="search.svg" size={18} />

            <input
              type="search"
              aria-label="Search dashboard"
              placeholder="Search videos, music and more..."
              value={searchQuery}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              className="
                h-full min-w-0 flex-1
                bg-transparent text-sm
                outline-none placeholder:text-[#a7a5b2]
              "
            />
          </div>

          {/* ========================================
              HERO BANNER
          ======================================== */}

          <DashboardWelcomeSection onShowHowItWorks={onShowHowItWorks} />

          {/* ========================================
              START A NEW VIDEO
          ======================================== */}

          <DashboardVideoFormats formats={filteredFormats} />

          {/* ========================================
              RECENT PROJECTS
          ======================================== */}

          <DashboardRecentProjects
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            filteredProjects={filteredProjects}
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
            onClearFilters={onClearFilters}
            onRename={onRename}
            onDelete={onDelete}
          />
        </main>
  );
}
