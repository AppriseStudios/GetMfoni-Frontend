"use client";

import { useState } from "react";

import DashboardHomeContent from "@/components/dashboard/home/DashboardHomeContent";
import DashboardHomeDialogs from "@/components/dashboard/home/DashboardHomeDialogs";
import DashboardHomeHeader from "@/components/dashboard/home/DashboardHomeHeader";
import DashboardHomeSidebar from "@/components/dashboard/home/DashboardHomeSidebar";
import { videoFormats } from "@/components/dashboard/home/dashboard-home.data";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  const filteredFormats = videoFormats.filter((format) =>
    `${format.title} ${format.description}`
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase()),
  );

  return (
    <div className="min-h-dvh w-full bg-[#12121f] text-white">
      <DashboardHomeSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="min-w-0 lg:ml-[220px]">
        <DashboardHomeHeader
          sidebarOpen={sidebarOpen}
          onOpenSidebar={() => setSidebarOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <DashboardHomeContent
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filteredFormats={filteredFormats}
          onShowHowItWorks={() => setShowHowItWorks(true)}
        />
      </div>

      <DashboardHomeDialogs
        showHowItWorks={showHowItWorks}
        setShowHowItWorks={setShowHowItWorks}
      />
    </div>
  );
}
