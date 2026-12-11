"use client";

import Link from "next/link";
import type { Dispatch, SetStateAction } from "react";
import DashboardIcon from "@/components/dashboard/home/DashboardIcon";
import { gradientButton } from "@/components/dashboard/home/dashboard-home.data";

export default function DashboardHomeDialogs({
  showHowItWorks, setShowHowItWorks,
  renamingId, setRenamingId, renameValue, setRenameValue, handleRename,
  deleteId, setDeleteId, handleDelete,
}: {
  showHowItWorks: boolean;
  setShowHowItWorks: Dispatch<SetStateAction<boolean>>;
  renamingId: number | null;
  setRenamingId: Dispatch<SetStateAction<number | null>>;
  renameValue: string;
  setRenameValue: Dispatch<SetStateAction<string>>;
  handleRename: () => void;
  deleteId: number | null;
  setDeleteId: Dispatch<SetStateAction<number | null>>;
  handleDelete: () => void;
}) {
  return (
    <>
      {/* ========================================
          HOW IT WORKS MODAL
      ======================================== */}

      {showHowItWorks && (
        <div
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            bg-black/70 p-4 backdrop-blur-sm
          "
          onClick={() => setShowHowItWorks(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="how-it-works-title"
            onClick={(event) => event.stopPropagation()}
            className="
              w-full max-w-[480px]
              rounded-[20px] border border-[#2a2a45]
              bg-[#16162a] p-6 shadow-2xl
              sm:p-8
            "
          >
            <div className="mb-6 flex items-center justify-between">
              <h2
                id="how-it-works-title"
                className="text-xl font-bold"
              >
                How It Works
              </h2>

              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setShowHowItWorks(false)}
                className="
                  flex size-8 cursor-pointer
                  items-center justify-center
                  rounded-full bg-[#1e1e32]
                  text-xl text-[#a7a5b2]
                  hover:text-white
                "
              >
                ×
              </button>
            </div>

            <div className="flex flex-col gap-5">
              {[
                {
                  title: "Choose your video format",
                  description:
                    "Select a music video, lyric video, Spotify Canvas or album artwork video.",
                },
                {
                  title: "Upload your music",
                  description:
                    "Add your audio track and choose the visuals for your project.",
                },
                {
                  title: "Create and export",
                  description:
                    "Generate your video, preview the result and export when ready.",
                },
              ].map((step, index) => (
                <div key={step.title} className="flex gap-4">
                  <span
                    className="
                      flex size-9 shrink-0 items-center
                      justify-center rounded-full
                      bg-[#783bdb] text-sm font-bold
                    "
                  >
                    {index + 1}
                  </span>

                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-semibold">
                      {step.title}
                    </h3>

                    <p className="text-[13px] leading-5 text-[#a7a5b2]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/dashboard/create-video"
              className={`${gradientButton} mt-8 min-h-12 w-full`}
            >
              Create New Video

              <DashboardIcon
                name="arrow-white.svg"
                size={16}
              />
            </Link>
          </div>
        </div>
      )}

      {/* ========================================
          RENAME PROJECT MODAL
      ======================================== */}

      {renamingId !== null && (
        <div
          className="
            fixed inset-0 z-[100] flex
            items-center justify-center
            bg-black/70 p-4 backdrop-blur-sm
          "
        >
          <form
            role="dialog"
            aria-modal="true"
            aria-labelledby="rename-title"
            onSubmit={(event) => {
              event.preventDefault();
              handleRename();
            }}
            className="
              w-full max-w-[400px]
              rounded-[16px] border border-[#2a2a45]
              bg-[#16162a] p-6
            "
          >
            <h2 id="rename-title" className="mb-5 text-lg font-semibold">
              Rename Project
            </h2>

            <label
              htmlFor="project-name"
              className="mb-2 block text-sm text-[#a7a5b2]"
            >
              Project name
            </label>

            <input
              id="project-name"
              autoFocus
              value={renameValue}
              onChange={(event) =>
                setRenameValue(event.target.value)
              }
              required
              className="
                h-12 w-full rounded-[10px]
                border border-[#30303d]
                bg-[#1e1e32] px-4
                text-sm text-white outline-none
                focus:border-[#783bdb]
              "
            />

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setRenamingId(null)}
                className="
                  cursor-pointer rounded-full
                  border border-[#30303d]
                  px-5 py-2.5 text-sm
                "
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={!renameValue.trim()}
                className={`${gradientButton} cursor-pointer px-5 py-2.5 disabled:opacity-50`}
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ========================================
          DELETE PROJECT CONFIRMATION
      ======================================== */}

      {deleteId !== null && (
        <div
          className="
            fixed inset-0 z-[100] flex
            items-center justify-center
            bg-black/70 p-4 backdrop-blur-sm
          "
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="
              w-full max-w-[400px]
              rounded-[16px] border border-[#2a2a45]
              bg-[#16162a] p-6
            "
          >
            <h2 id="delete-title" className="mb-3 text-lg font-semibold">
              Delete Project?
            </h2>

            <p className="text-sm leading-6 text-[#a7a5b2]">
              This will remove the project from your current
              dashboard preview.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="
                  cursor-pointer rounded-full
                  border border-[#30303d]
                  px-5 py-2.5 text-sm
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="
                  cursor-pointer rounded-full
                  bg-red-600 px-5 py-2.5
                  text-sm font-semibold
                  transition-colors hover:bg-red-500
                "
              >
                Delete Project
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
