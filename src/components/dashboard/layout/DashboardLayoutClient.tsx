"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import RequireAuth from "@/components/auth/shared/RequireAuth";
import DashboardSidebar from "@/components/dashboard/layout/DashboardSidebar";
import DashboardTopbar from "@/components/dashboard/layout/DashboardTopbar";

export default function DashboardLayoutClient({
  children,
}: { children: ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // The dashboard home renders its own dashboard navigation and header.
  // Keep the shared shell for the other dashboard routes only.
  if (pathname === "/dashboard") {
    return <RequireAuth>{children}</RequireAuth>;
  }

  return (
    <RequireAuth>
      <div className="min-h-dvh bg-[#12121f] text-white">
        <DashboardSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="min-w-0 lg:ml-[220px]">
          <DashboardTopbar
            sidebarOpen={sidebarOpen}
            onOpenSidebar={() => setSidebarOpen(true)}
          />
          {children}
        </div>
      </div>
    </RequireAuth>
  );
}
