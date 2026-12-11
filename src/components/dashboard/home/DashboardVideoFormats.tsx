"use client";

import Image from "next/image";
import Link from "next/link";
import DashboardIcon from "@/components/dashboard/home/DashboardIcon";
import type { DashboardVideoFormat } from "@/components/dashboard/home/dashboard-home.data";

export default function DashboardVideoFormats({
  formats,
}: { formats: DashboardVideoFormat[] }) {
  const filteredFormats = formats;
  return (
          <section className="flex min-w-0 flex-col gap-4">
            {/* Section Heading */}
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[18px] font-bold leading-7">
                Start a New Video
              </h2>

              <Link
                href="/dashboard/create-video"
                className="
                  flex shrink-0 items-center gap-1.5
                  text-[13px] leading-5
                  text-[#a7a5b2] transition-colors
                  hover:text-white sm:text-[14px]
                "
              >
                View All

                <DashboardIcon
                  name="arrow-right.svg"
                  size={14}
                />
              </Link>
            </div>

            {/* Video Format Cards */}
            <div
              className="
                grid grid-cols-1 gap-4
                min-[480px]:grid-cols-2
                md:grid-cols-3
                xl:grid-cols-5
              "
            >
              {filteredFormats.map((format) => (
                <Link
                  key={format.type}
                  href={`/dashboard/create-video?type=${format.type}`}
                  className="
                    group flex min-w-0 flex-col
                    overflow-hidden rounded-[16px]
                    border border-[#2a2a45]
                    bg-[#1e1e32]
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-[#783bdb]
                    hover:shadow-[0_8px_30px_rgba(120,59,219,0.15)]
                  "
                >
                  {/* Card Image */}
                  <div
                    className="
                      relative aspect-[7/6] w-full
                      overflow-hidden rounded-[14px]
                    "
                  >
                    <Image
                      src={`/images/dashboard/${format.image}`}
                      alt={format.title}
                      fill
                      sizes="(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 50vw"
                      className="
                        object-cover transition-transform
                        duration-500 group-hover:scale-105
                      "
                    />

                    {/* Colored Format Icon */}
                    <div
                      className="
                        absolute left-0 top-0
                        flex size-10 items-center
                        justify-center rounded-[14px]
                      "
                      style={{
                        backgroundColor: format.color,
                      }}
                    >
                      <DashboardIcon
                        name={format.icon}
                        size={20}
                      />
                    </div>
                  </div>

                  {/* Card Description */}
                  <div className="flex flex-1 flex-col gap-1 px-4 pb-3 pt-3">
                    <h3 className="text-[14px] font-semibold leading-5">
                      {format.title}
                    </h3>

                    <p className="text-[12px] font-normal leading-[19.5px] text-[#a7a5b2]">
                      {format.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {filteredFormats.length === 0 && (
              <div className="rounded-xl border border-[#2a2a45] p-6 text-center text-sm text-[#a7a5b2]">
                No video formats match your search.
              </div>
            )}
          </section>
  );
}
