"use client";

import { useState } from "react";
import { Bell, Menu } from "lucide-react";

import AccountMenu from "@/components/dashboard/layout/AccountMenu";

export default function DashboardTopbar({
  onOpenSidebar,
  sidebarOpen,
}: {
  onOpenSidebar: () => void;
  sidebarOpen: boolean;
}) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
        <header
          className="
            sticky top-0 z-30 flex h-[76px]
            items-center justify-between gap-4
            border-b border-[#2a2a45]
            bg-[#16162a] px-4
            sm:px-6 xl:px-8
          "
        >
          <button
            type="button"
            aria-label="Open sidebar"
            aria-controls="dashboard-sidebar"
            aria-expanded={sidebarOpen}
            onClick={() => onOpenSidebar()}
            className="
              flex size-10 items-center
              justify-center rounded-[10px]
              border border-[#2a2a45]
              lg:hidden
            "
          >
            <Menu size={22} />
          </button>

          <div className="ml-auto flex items-center gap-3">
            {/* Notifications */}

            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => {
                  setNotificationsOpen(
                    !notificationsOpen
                  );
                }}
                className="
                  flex size-9 cursor-pointer
                  items-center justify-center
                  rounded-full border
                  border-[#2a2a45]
                  bg-[#1e1e32]
                  hover:bg-[#303047]
                "
              >
                <Bell size={18} />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 top-12 z-50 w-[210px] rounded-xl border border-[#2a2a45] bg-[#1e1e32] p-4 shadow-xl">
                  <h3 className="mb-2 text-sm font-semibold">
                    Notifications
                  </h3>

                  <p className="text-xs text-[#a7a5b2]">
                    No new notifications.
                  </p>
                </div>
              )}
            </div>


            <AccountMenu />
          </div>
        </header>
  );
}
