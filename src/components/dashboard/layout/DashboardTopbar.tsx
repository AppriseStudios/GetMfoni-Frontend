"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bell, ChevronDown, Coins, Menu } from "lucide-react";

export default function DashboardTopbar({
  onOpenSidebar,
  sidebarOpen,
}: {
  onOpenSidebar: () => void;
  sidebarOpen: boolean;
}) {
  const [profileOpen, setProfileOpen] = useState(false);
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

                  setProfileOpen(false);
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

            {/* Credits */}

            <Link
              href="/#pricing"
              className="
                flex h-[38px] items-center gap-2
                rounded-full border
                border-[#2a2a45]
                bg-[#1e1e32] px-3
              "
            >
              <span
                className="
                  flex size-5 items-center
                  justify-center rounded-[6px]
                  bg-[linear-gradient(135deg,#f59e0b,#f97316)]
                "
              >
                <Coins size={14} />
              </span>

              <span className="whitespace-nowrap text-xs font-medium sm:text-sm">
                12 Credits
              </span>
            </Link>

            {/* Profile */}

            <div className="relative">
              <button
                type="button"
                aria-label="Account menu"
                aria-expanded={profileOpen}
                onClick={() => {
                  setProfileOpen(!profileOpen);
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

                <ChevronDown
                  size={16}
                  className="hidden sm:block"
                />
              </button>

              {profileOpen && (
                <div
                  className="
                    absolute right-0 top-12 z-50
                    w-[180px] rounded-xl
                    border border-[#2a2a45]
                    bg-[#1e1e32] p-1.5
                    shadow-xl
                  "
                >
                  {[
                    {
                      title: "Subscription",
                      href: "/#pricing",
                    },
                  ].map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() =>
                        setProfileOpen(false)
                      }
                      className="
                        block rounded-lg
                        px-3 py-2.5 text-sm
                        hover:bg-[#303047]
                      "
                    >
                      {item.title}
                    </Link>
                  ))}

                  <div className="my-1 h-px bg-[#30303d]" />

                  <Link
                    href="/signin"
                    onClick={() =>
                      setProfileOpen(false)
                    }
                    className="
                      block rounded-lg
                      px-3 py-2.5 text-sm
                      text-red-400
                      hover:bg-red-500/10
                    "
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
