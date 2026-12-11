"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DashboardIcon from "@/components/dashboard/home/DashboardIcon";

export default function DashboardHomeHeader({
  sidebarOpen,
  onOpenSidebar,
  searchQuery,
  onSearchChange,
  credits,
}: {
  sidebarOpen: boolean;
  onOpenSidebar: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  credits: number;
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
        <header
          className="
            sticky top-0 z-30
            flex min-h-[76px] items-center
            justify-between gap-4
            border-b border-[#2a2a45]
            bg-[#16162a]
            px-4 py-3
            sm:px-6 xl:px-8
          "
        >
          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Open sidebar"
            aria-controls="dashboard-sidebar"
            aria-expanded={sidebarOpen}
            onClick={() => onOpenSidebar()}
            className="
              flex size-10 shrink-0 cursor-pointer
              items-center justify-center
              rounded-[10px] border border-[#2a2a45]
              lg:hidden
            "
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Search Bar */}
          <div
            className="
              hidden h-[42px] w-full max-w-[600px]
              items-center gap-3
              rounded-[12px] border border-[#2a2a45]
              bg-[#1e1e32] px-4
              focus-within:border-[#783bdb]
              md:flex
            "
          >
            <DashboardIcon name="search.svg" size={18} />

            <input
              type="search"
              aria-label="Search dashboard"
              placeholder="Search videos, music, clips and more..."
              value={searchQuery}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              className="
                h-full min-w-0 flex-1
                bg-transparent text-[14px]
                text-white outline-none
                placeholder:text-[#a7a5b2]
              "
            />
          </div>

          {/* Header right section */}
          <div className="ml-auto flex shrink-0 items-center gap-3">

            {/* Notification Button */}
            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => {
                  setNotificationsOpen((previous) => !previous);
                  setProfileOpen(false);
                }}
                className="
                  flex size-9 cursor-pointer
                  items-center justify-center
                  rounded-full border border-[#2a2a45]
                  bg-[#1e1e32] transition-colors
                  hover:bg-[#303047]
                "
              >
                <DashboardIcon
                  name="notification.svg"
                  size={18}
                />
              </button>

              {notificationsOpen && (
                <div
                  className="
                    absolute right-0 top-[calc(100%+12px)]
                    z-50 w-[240px]
                    rounded-[14px] border border-[#2a2a45]
                    bg-[#1e1e32] p-4 shadow-xl
                  "
                >
                  <h3 className="mb-3 text-sm font-semibold">
                    Notifications
                  </h3>

                  <p className="text-[13px] leading-5 text-[#a7a5b2]">
                    No new notifications.
                  </p>
                </div>
              )}
            </div>

            {/* Credits Badge */}
            <Link
              href="/#pricing"
              className="
                flex h-[38px] items-center gap-2
                rounded-full border border-[#2a2a45]
                bg-[#1e1e32] px-3
                transition-colors hover:bg-[#29293e]
              "
            >
              <span
                className="
                  flex size-5 shrink-0
                  items-center justify-center rounded-[6px]
                  bg-[linear-gradient(135deg,#f59e0b,#f97316)]
                "
              >
                <DashboardIcon name="credits.svg" size={14} />
              </span>

              <span className="whitespace-nowrap text-[12px] font-medium sm:text-[14px]">
                {credits} Credits
              </span>
            </Link>

            {/* User Profile */}
            <div className="relative">
              <button
                type="button"
                aria-label="Account menu"
                aria-expanded={profileOpen}
                onClick={() => {
                  setProfileOpen((previous) => !previous);
                  setNotificationsOpen(false);
                }}
                className="flex cursor-pointer items-center gap-2"
              >
                <div className="relative size-9 overflow-hidden rounded-full">
                  <Image
                    src="/images/dashboard/avatar.png"
                    alt="User profile"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>

                <DashboardIcon
                  name="chevron-down.svg"
                  size={16}
                  className="hidden sm:inline-flex"
                />
              </button>

              {profileOpen && (
                <div
                  className="
                    absolute right-0 top-[calc(100%+12px)]
                    z-50 w-[190px] overflow-hidden
                    rounded-[12px] border border-[#2a2a45]
                    bg-[#1e1e32] p-1.5 shadow-xl
                  "
                >
                  <Link
                    href="/#pricing"
                    className="block rounded-lg px-3 py-2.5 text-sm hover:bg-[#303047]"
                  >
                    Subscription
                  </Link>

                  <div className="my-1 h-px bg-[#30303d]" />

                  <Link
                    href="/signin"
                    className="block rounded-lg px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/10"
                  >
                    Back to Login
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>
  );
}
