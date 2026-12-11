"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Video,
  Music2,
  Film,
  Upload,
  FolderOpen,
  Plus,
  Zap,
  Crown,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";

const navigationGroups = [
  [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "My Videos",
      href: "/dashboard/projects",
      icon: Video,
    },
    {
      title: "Music",
      href: "/dashboard/music",
      icon: Music2,
    },
    {
      title: "Clips",
      href: "/dashboard/clips",
      icon: Film,
    },
    {
      title: "Uploads",
      href: "/dashboard/uploads",
      icon: Upload,
    },
  ],
  [
    {
      title: "Projects",
      href: "/dashboard/projects",
      icon: FolderOpen,
    },
  ],
];

const gradientButton = `
  flex items-center justify-center gap-2
  rounded-full
  bg-[linear-gradient(90deg,#a855f7,#ec4899)]
  px-4 py-2.5 text-sm font-semibold
  text-white transition-all hover:brightness-110
`;

export default function DashboardSidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  return (
    <>
      {/* Mobile Overlay */}

      {isOpen && (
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

      <aside
        id="dashboard-sidebar"
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-dvh w-[220px] flex-col
          overflow-y-auto border-r
          border-[#2a2a45]
          bg-[#16162a] px-4 py-8
          transition-transform duration-300
          lg:translate-x-0
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* Logo */}

        <div className="flex items-center justify-between pb-10">
          <Link
            href="/dashboard"
            onClick={() => onClose()}
            className="flex items-center gap-2"
          >
            <span className="flex items-end gap-[2px]">
              {[12, 18, 24, 18, 12].map(
                (height, index) => (
                  <span
                    key={index}
                    className="w-1 rounded-[2px]"
                    style={{
                      height,
                      backgroundColor:
                        index === 2
                          ? "#e43dad"
                          : "#783bdb",
                    }}
                  />
                )
              )}
            </span>

            <span className="flex flex-col">
              <span className="text-xl font-bold">
                GetMfoni
              </span>

              <span className="whitespace-nowrap text-[11px] text-[#a7a5b2]">
                by Apprise Studios
              </span>
            </span>
          </Link>

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => onClose()}
            className="lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}

        <nav className="flex flex-1 flex-col gap-1">
          {navigationGroups.map(
            (group, groupIndex) => (
              <div
                key={groupIndex}
                className="flex flex-col gap-1"
              >
                {groupIndex > 0 && (
                  <div className="py-3">
                    <div className="h-px bg-[#30303d]" />
                  </div>
                )}

                {group.map((item) => {
                  const Icon = item.icon;

                  const active =
                    item.href === "/dashboard"
                      ? pathname === item.href
                      : pathname === item.href ||
                        pathname.startsWith(
                          `${item.href}/`
                        );

                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      aria-current={
                        active ? "page" : undefined
                      }
                      onClick={() =>
                        onClose()
                      }
                      className={`
                        flex items-center gap-3
                        rounded-[14px] px-4 py-2.5
                        text-sm font-medium
                        transition-colors
                        ${
                          active
                            ? "bg-[#783bdb] text-white"
                            : "text-[#a7a5b2] hover:bg-[#24243b] hover:text-white"
                        }
                      `}
                    >
                      <Icon size={18} />

                      {item.title}
                    </Link>
                  );
                })}
              </div>
            )
          )}

          <div className="pt-3">
            <Link
              href="/dashboard/create-video"
              onClick={() =>
                onClose()
              }
              className={`${gradientButton} w-full`}
            >
              <Plus size={16} />

              Create Video
            </Link>
          </div>
        </nav>

        {/* Free Plan */}

        <div className="flex flex-col gap-3 pt-10">
          <div
            className="
              rounded-xl border
              border-[#2a2a45]
              bg-[#1e1e32] p-4
            "
          >
            <div className="flex items-center gap-2">
              <span
                className="
                  flex size-7 items-center
                  justify-center rounded-full
                  bg-[linear-gradient(135deg,#ec4899,#a855f7)]
                "
              >
                <Zap size={14} />
              </span>

              <span className="text-sm font-semibold">
                Free Plan
              </span>
            </div>

            <p className="mb-2 mt-2 text-xs text-[#a7a5b2]">
              12 Credits Left
            </p>

            <div className="h-[6px] overflow-hidden rounded-full bg-[#30303d]">
              <div className="h-full w-[40%] rounded-full bg-[linear-gradient(90deg,#a855f7,#ec4899)]" />
            </div>
          </div>

          <Link
            href="/#pricing"
            className={gradientButton}
          >
            <Crown size={16} />

            Upgrade Plan
          </Link>
        </div>
      </aside>
    </>
  );
}
