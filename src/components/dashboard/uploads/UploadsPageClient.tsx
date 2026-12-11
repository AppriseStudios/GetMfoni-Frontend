
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import UploadsHeader from "@/components/dashboard/uploads/UploadsHeader";
import UploadsFilters from "@/components/dashboard/uploads/UploadsFilters";
import UploadsList from "@/components/dashboard/uploads/UploadsList";
import UploadModal from "@/components/dashboard/uploads/UploadModal";
import PreviewModal from "@/components/dashboard/uploads/PreviewModal";

import {
  initialUploads,
  formatFileSize,
  gradientButton,
} from "@/components/dashboard/uploads/uploads.data";

import type {
  MediaFile,
  MediaType,
  FilterType,
} from "@/components/dashboard/uploads/uploads.types";

export default function UploadsPage() {
  // =====================================
  // STATES
  // =====================================

  const [uploads, setUploads] =
    useState<MediaFile[]>(initialUploads);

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

  const objectUrls =
    useRef<Set<string>>(new Set());

  // =====================================
  // CLEANUP OBJECT URLS
  // =====================================

  useEffect(() => {
    const urls = objectUrls.current;

    return () => {
      urls.forEach((url) =>
        URL.revokeObjectURL(url)
      );

      urls.clear();
    };
  }, []);

  // =====================================
  // TOAST TIMEOUT
  // =====================================

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast("");
    }, 3000);

    return () =>
      window.clearTimeout(timer);
  }, [toast]);

  // =====================================
  // ESCAPE KEY
  // =====================================

  useEffect(() => {
    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key !== "Escape") return;

      setUploadModalOpen(false);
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

  const filteredUploads = uploads.filter(
    (file) =>
      activeFilter === "All" ||
      file.type === activeFilter
  );

  // =====================================
  // UPLOAD FILES
  // =====================================

  const handleUpload = (files: File[]) => {
    const newUploads: MediaFile[] = files
      .filter((file) =>
        /^(audio|video|image)\//.test(file.type)
      )
      .map((file) => {
        const type: MediaType =
          file.type.startsWith("audio/")
            ? "Audio"
            : file.type.startsWith("video/")
              ? "Video"
              : "Image";

        const url = URL.createObjectURL(file);

        objectUrls.current.add(url);

        return {
          id: crypto.randomUUID(),
          name: file.name.replace(/\.[^.]+$/, ""),
          fileName: file.name,
          type,
          size: formatFileSize(file.size),
          date: "Just now",
          image:
            type === "Image"
              ? url
              : type === "Audio"
                ? "/images/uploads/audio-file.png"
                : "",
          url,
        };
      });

    if (newUploads.length === 0) return;

    setUploads((previous) => [
      ...newUploads,
      ...previous,
    ]);

    setUploadModalOpen(false);
    setActiveFilter("All");

    setToast(
      `${newUploads.length} file(s) added to your local preview.`
    );
  };

  // =====================================
  // RENAME FILE
  // =====================================

  const openRenameModal = (file: MediaFile) => {
    setRenameFile(file);
    setRenameValue(file.name);
  };

  const handleRename = () => {
    if (!renameFile || !renameValue.trim()) {
      return;
    }

    setUploads((previous) =>
      previous.map((file) =>
        file.id === renameFile.id
          ? {
              ...file,
              name: renameValue.trim(),
            }
          : file
      )
    );

    setRenameFile(null);
    setRenameValue("");

    setToast("File renamed successfully.");
  };

  // =====================================
  // DELETE FILE
  // =====================================

  const handleDelete = () => {
    if (!deleteFile) return;

    if (deleteFile.url) {
      URL.revokeObjectURL(deleteFile.url);

      objectUrls.current.delete(
        deleteFile.url
      );
    }

    setUploads((previous) =>
      previous.filter(
        (file) => file.id !== deleteFile.id
      )
    );

    setDeleteFile(null);

    setToast("File removed from your preview.");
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

      <UploadsList
        files={filteredUploads}
        onPreview={setPreviewFile}
        onRename={openRenameModal}
        onDelete={setDeleteFile}
        onUpload={() =>
          setUploadModalOpen(true)
        }
      />

      {/* ==================================
          UPLOAD MODAL
      ================================== */}

      {uploadModalOpen && (
        <UploadModal
          onClose={() =>
            setUploadModalOpen(false)
          }
          onUpload={handleUpload}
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
              Rename File
            </h2>

            <label
              htmlFor="file-name"
              className="mb-2 block text-sm text-[#a7a5b2]"
            >
              File name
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
                disabled={!renameValue.trim()}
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
              Delete File?
            </h2>

            <p className="text-sm leading-6 text-[#a7a5b2]">
              Are you sure you want to remove{" "}
              <span className="font-medium text-white">
                {deleteFile.name}
              </span>{" "}
              from your uploads preview?
            </p>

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
                onClick={handleDelete}
                className="
                  cursor-pointer rounded-full
                  bg-red-600 px-6 py-2.5
                  text-sm font-semibold
                  hover:bg-red-500
                "
              >
                Delete File
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================
          TOAST NOTIFICATION
      ================================== */}

      {toast && (
        <div
          role="status"
          className="
            fixed bottom-6 right-4 z-[120]
            flex max-w-[calc(100vw-32px)]
            items-center gap-3 rounded-xl
            border border-[#2a2a45]
            bg-[#252538] px-4 py-3
            shadow-2xl sm:right-6
          "
        >
          <span
            className="
              flex size-6 shrink-0 items-center
              justify-center rounded-full
              bg-green-500/20
              text-sm text-green-400
            "
          >
            ✓
          </span>

          <p className="text-[13px]">
            {toast}
          </p>

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToast("")}
            className="
              ml-2 cursor-pointer
              text-lg text-[#a7a5b2]
            "
          >
            ×
          </button>
        </div>
      )}
    </main>
  );
}
