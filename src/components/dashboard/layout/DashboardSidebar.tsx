"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import DashboardIcon from "@/components/dashboard/home/DashboardIcon";
import HelpCenterButton from "@/components/help-center/HelpCenterButton";
import {
  navigationGroups,
  gradientButton,
} from "@/components/dashboard/home/dashboard-home.data";

export default function DashboardSidebar({
  isOpen,
  onClose,
  credits = 12,
}: {
  isOpen: boolean;
  onClose: () => void;
  credits?: number;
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
            className="flex items-center gap-3 px-2"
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
              <span className="text-[20px] font-bold leading-[25px]">
                GetMfoni
              </span>

              <span className="whitespace-nowrap text-[12px] leading-[15px] text-[#a7a5b2]">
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

        <nav
          aria-label="Dashboard navigation"
          className="flex flex-1 flex-col gap-1"
        >
          {navigationGroups.map(
            (group, groupIndex) => (
              <div
                key={groupIndex}
                className="flex flex-col gap-1"
              >
                {groupIndex === 1 && (
                  <div className="py-3">
                    <div className="h-px bg-[#30303d]" />
                  </div>
                )}

                {group.map((item) => {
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
                        flex min-h-10 items-center gap-3
                        rounded-[14px] px-4 py-[10px]
                        text-[14px] font-medium leading-5
                        transition-colors duration-200
                        ${
                          active
                            ? "bg-[#783bdb] text-white"
                            : "text-[#a7a5b2] hover:bg-[#24243b] hover:text-white"
                        }
                      `}
                    >
                      <DashboardIcon name={item.icon} />

                      <span className="whitespace-nowrap">{item.title}</span>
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
              className={`${gradientButton} w-full justify-start px-4 py-[10px]`}
            >
              <DashboardIcon name="plus.svg" size={16} />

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
                <DashboardIcon name="lightning.svg" size={14} />
              </span>

              <span className="text-sm font-semibold">
                Free Plan
              </span>
            </div>

            <p className="mb-2 mt-2 text-xs text-[#a7a5b2]">
              {credits} Credits Left
            </p>

            <div
              role="progressbar"
              aria-label="Remaining credits"
              aria-valuemin={0}
              aria-valuemax={30}
              aria-valuenow={Math.min(Math.max(credits, 0), 30)}
              className="h-[6px] overflow-hidden rounded-full bg-[#30303d]"
            >
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#a855f7,#ec4899)]"
                style={{
                  width: `${(Math.min(Math.max(credits, 0), 30) / 30) * 100}%`,
                }}
              />
            </div>
          </div>

          <Link
            href="/#pricing"
            className={`${gradientButton} w-full px-4 py-[10px]`}
          >
            <DashboardIcon name="crown.svg" size={16} />

            Upgrade Plan
          </Link>

          <HelpCenterButton
            onOpen={onClose}
            className="
              flex min-h-10 w-full items-center justify-center gap-2
              rounded-full border border-[#2a2a45]
              bg-[#1e1e32] px-4 py-[10px]
              text-sm font-semibold leading-5 text-white
              transition-colors hover:bg-[#24243b]
            "
          />
        </div>
      </aside>
    </>
  );
}
