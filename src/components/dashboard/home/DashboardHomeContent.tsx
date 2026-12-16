"use client";

import type { DashboardVideoFormat } from "@/components/dashboard/home/dashboard-home.data";
import DashboardIcon from "@/components/dashboard/home/DashboardIcon";
import DashboardWelcomeSection from "@/components/dashboard/home/DashboardWelcomeSection";
import DashboardVideoFormats from "@/components/dashboard/home/DashboardVideoFormats";
import ProjectsBrowser from "@/components/dashboard/projects/ProjectsBrowser";

export default function DashboardHomeContent({
  searchQuery, onSearchChange, filteredFormats, onShowHowItWorks,
}: {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filteredFormats: DashboardVideoFormat[];
  onShowHowItWorks: () => void;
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
              placeholder="Search your videos and formats..."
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

          <ProjectsBrowser search={searchQuery} limit={10} />
        </main>
  );
}
