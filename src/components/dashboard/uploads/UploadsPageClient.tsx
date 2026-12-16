
"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import UploadsHeader from "@/components/dashboard/uploads/UploadsHeader";
import UploadsFilters from "@/components/dashboard/uploads/UploadsFilters";
import UploadsList from "@/components/dashboard/uploads/UploadsList";
import UploadModal from "@/components/dashboard/uploads/UploadModal";
import PreviewModal from "@/components/dashboard/uploads/PreviewModal";

import {
  gradientButton,
  toMediaFiles,
} from "@/components/dashboard/uploads/uploads.data";

import { ErrorBox, LoadingBox, Toast } from "@/components/ui/Feedback";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage } from "@/lib/api";

import type {
  MediaFile,
  FilterType,
} from "@/components/dashboard/uploads/uploads.types";

export default function UploadsPage() {
  // =====================================
  // STATES
  // =====================================

  const { data: tracks, error, reload } = useApi("tracks", api.tracks);

  const [activeFilter, setActiveFilter] =
    useState<FilterType>("All");

  const [uploadModalOpen, setUploadModalOpen] =
    useState(false);

  const [previewFile, setPreviewFile] =
    useState<MediaFile | null>(null);

  const [renameFile, setRenameFile] =
    useState<MediaFile | null>(null);

  const [renameValue, setRenameValue] =
    useState("");

  const [deleteFile, setDeleteFile] =
    useState<MediaFile | null>(null);

  const [toast, setToast] = useState("");

  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");

  const closeUpload = useCallback(() => setUploadModalOpen(false), []);
  const dismissToast = useCallback(() => setToast(""), []);

  // =====================================
  // ESCAPE KEY
  // =====================================

  useEffect(() => {
    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key !== "Escape") return;

      setPreviewFile(null);
      setRenameFile(null);
      setDeleteFile(null);
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleEscape
      );
  }, []);

  // =====================================
  // FILTER UPLOADS
  // =====================================

  const filteredUploads = toMediaFiles(tracks ?? []).filter(
    (file) =>
      activeFilter === "All" ||
      file.type === activeFilter
  );

  // =====================================
  // RENAME AND DELETE
  // =====================================

  const openRenameModal = (file: MediaFile) => {
    setActionError("");
    setRenameFile(file);
    setRenameValue(file.name);
  };

  const openDeleteModal = (file: MediaFile) => {
    setActionError("");
    setDeleteFile(file);
  };

  const run = async (action: () => Promise<unknown>, message: string) => {
    setBusy(true);
    setActionError("");
    try {
      await action();
      setRenameFile(null);
      setDeleteFile(null);
      setToast(message);
      reload();
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleRename = () => {
    if (!renameFile || !renameValue.trim()) return;
    void run(
      () => api.renameTrack(renameFile.trackId, renameValue.trim()),
      "Track renamed."
    );
  };

  const handleDelete = () => {
    if (!deleteFile) return;
    void run(() => api.deleteTrack(deleteFile.trackId), "Track deleted.");
  };

  return (
    <main
      className="
        min-h-dvh w-full min-w-0
        bg-[#12121f] px-4 py-7
        text-white sm:px-6 xl:px-8
      "
    >
      {/* ==================================
          PAGE HEADER
      ================================== */}

      <UploadsHeader
        onUpload={() =>
          setUploadModalOpen(true)
        }
      />

      {/* ==================================
          FILTERS
      ================================== */}

      <UploadsFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      {/* ==================================
          UPLOADS LIST
      ================================== */}

      {tracks ? (
        <UploadsList
          files={filteredUploads}
          onPreview={setPreviewFile}
          onRename={openRenameModal}
          onDelete={openDeleteModal}
          onUpload={() => setUploadModalOpen(true)}
        />
      ) : error ? (
        <ErrorBox error={error} onRetry={reload} />
      ) : (
        <LoadingBox label="Loading your uploads..." />
      )}

      {/* ==================================
          UPLOAD MODAL
      ================================== */}

      {uploadModalOpen && (
        <UploadModal
          onClose={closeUpload}
          onUploaded={(track) => {
            setUploadModalOpen(false);
            setActiveFilter("All");
            setToast(`${track.name} uploaded.`);
            reload();
          }}
        />
      )}

      {/* ==================================
          PREVIEW MODAL
      ================================== */}

      {previewFile && (
        <PreviewModal
          file={previewFile}
          onClose={() =>
            setPreviewFile(null)
          }
        />
      )}

      {/* ==================================
          RENAME MODAL
      ================================== */}

      {renameFile && (
        <div
          className="
            fixed inset-0 z-[100] flex
            items-center justify-center
            bg-black/70 p-4 backdrop-blur-sm
          "
          onClick={() => setRenameFile(null)}
        >
          <form
            role="dialog"
            aria-modal="true"
            aria-labelledby="rename-title"
            onClick={(event) =>
              event.stopPropagation()
            }
            onSubmit={(event) => {
              event.preventDefault();
              handleRename();
            }}
            className="
              w-full max-w-[400px]
              rounded-[16px] border
              border-[#2a2a45]
              bg-[#16162a] p-6
            "
          >
            <h2
              id="rename-title"
              className="mb-5 text-lg font-semibold"
            >
              Rename Track
            </h2>

            <label
              htmlFor="file-name"
              className="mb-2 block text-sm text-[#a7a5b2]"
            >
              Song title
            </label>

            <input
              id="file-name"
              autoFocus
              required
              value={renameValue}
              onChange={(event) =>
                setRenameValue(
                  event.target.value
                )
              }
              className="
                h-12 w-full rounded-[10px]
                border border-[#30303d]
                bg-[#1e1e32] px-4
                text-sm text-white outline-none
                focus:border-[#783bdb]
              "
            />

            {actionError && (
              <div className="mt-4">
                <ErrorBox error={actionError} />
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() =>
                  setRenameFile(null)
                }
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
                disabled={busy || !renameValue.trim()}
                className={`${gradientButton} px-6 py-2.5`}
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================================
          DELETE MODAL
      ================================== */}

      {deleteFile && (
        <div
          onClick={() => setDeleteFile(null)}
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
            onClick={(event) =>
              event.stopPropagation()
            }
            className="
              w-full max-w-[400px]
              rounded-[16px] border
              border-[#2a2a45]
              bg-[#16162a] p-6
            "
          >
            <h2
              id="delete-title"
              className="mb-3 text-lg font-semibold"
            >
              Delete Track?
            </h2>

            <p className="text-sm leading-6 text-[#a7a5b2]">
              This deletes{" "}
              <span className="font-medium text-white">
                {tracks?.find((track) => track.id === deleteFile.trackId)?.name}
              </span>{" "}
              and its cover art. Videos you already ordered are kept.
            </p>

            {actionError && (
              <div className="mt-4">
                <ErrorBox error={actionError} />
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() =>
                  setDeleteFile(null)
                }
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
                disabled={busy}
                onClick={handleDelete}
                className="
                  cursor-pointer rounded-full
                  bg-red-600 px-6 py-2.5
                  text-sm font-semibold
                  hover:bg-red-500
                "
              >
                Delete Track
              </button>
            </div>
          </div>
        </div>
      )}

      <Toast message={toast} onDismiss={dismissToast} />
    </main>
  );
}
