"use client";

import Link from "next/link";
import PricePanel from "@/components/dashboard/layout/PricePanel";
import DashboardIcon from "@/components/dashboard/home/DashboardIcon";
import { navigationGroups, gradientButton } from "@/components/dashboard/home/dashboard-home.data";

export default function DashboardHomeSidebar({
  isOpen,
  onClose,
}: { isOpen: boolean; onClose: () => void }) {
  const sidebarOpen = isOpen;
  return (
    <>
      {/* ========================================
          MOBILE SIDEBAR OVERLAY
      ======================================== */}

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => onClose()}
          className="
            fixed inset-0 z-40
            bg-black/60 backdrop-blur-sm
            lg:hidden
          "
        />
      )}

      {/* ========================================
          LEFT SIDEBAR
      ======================================== */}

      <aside
        id="dashboard-sidebar"
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-dvh w-[220px]
          shrink-0 flex-col
          overflow-y-auto
          border-r border-[#2a2a45]
          bg-[#16162a]
          px-4 py-8
          transition-transform duration-300
          lg:translate-x-0
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-2 pb-10">
          <Link
            href="/dashboard"
            className="flex items-center gap-3"
          >
            <span
              aria-hidden="true"
              className="flex items-end gap-[2px]"
            >
              {[12, 18, 24, 18, 12].map((height, index) => (
                <span
                  key={index}
                  className="w-1 rounded-[2px]"
                  style={{
                    height,
                    backgroundColor:
                      index === 2 ? "#e43dad" : "#783bdb",
                  }}
                />
              ))}
            </span>

            <span className="flex flex-col">
              <span className="text-[20px] font-bold leading-[25px]">
                GetMfoni
              </span>

              <span className="whitespace-nowrap text-[12px] leading-[15px] text-[#a7a5b2]">
                by Apprise Studios
              </span>
            </span>
          </Link>
        </div>

        {/* Sidebar Navigation */}
        <nav
          aria-label="Dashboard navigation"
          className="flex flex-1 flex-col gap-1"
        >
          {navigationGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="flex flex-col gap-1">
              {groupIndex !== 0 && (
                <div className="py-3">
                  <div className="h-px bg-[#30303d]" />
                </div>
              )}

              {group.map((item) => {
                const isActive = item.title === "Dashboard";

                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => onClose()}
                    className={`
                      flex min-h-10 items-center gap-3
                      rounded-[14px] px-4 py-[10px]
                      text-[14px] font-medium leading-5
                      transition-colors duration-200
                      ${
                        isActive
                          ? "bg-[#783bdb] text-white"
                          : "text-[#a7a5b2] hover:bg-[#24243b] hover:text-white"
                      }
                    `}
                  >
                    <DashboardIcon name={item.icon} />

                    <span className="whitespace-nowrap">
                      {item.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          ))}

          {/* Create Video Button */}
          <div className="px-1 pt-3">
            <Link
              href="/dashboard/create-video"
              className={`${gradientButton} w-full justify-start px-4 py-[10px]`}
            >
              <DashboardIcon name="plus.svg" size={16} />

              <span>Create Video</span>
            </Link>
          </div>
        </nav>

        <PricePanel />
      </aside>
    </>

  );
}
