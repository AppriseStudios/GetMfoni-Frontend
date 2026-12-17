
"use client";

import { useEffect, useRef } from "react";

import FeedbackForm from "./FeedbackForm";
import type { FeedbackData } from "./FeedbackForm";

const ICONS = "/icons/feedback";

interface FeedbackSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onBack: () => void;
  onSubmit?: (data: FeedbackData) => Promise<void>;
}

export default function FeedbackSidebar({
  isOpen,
  onClose,
  onBack,
  onSubmit,
}: FeedbackSidebarProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Leave Feedback"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
        fixed bottom-auto left-auto right-0 top-0
        m-0 w-full max-w-[336px]
        max-h-dvh overflow-hidden
        border-0 bg-transparent p-0
        text-white backdrop:bg-black/50
        sm:right-4 sm:top-4
        sm:max-h-[calc(100dvh-32px)]
      "
    >
      <aside
        className="
          relative flex w-full flex-col
          min-h-[565px]
          max-h-dvh
          overflow-hidden rounded-2xl
          border border-[#2a2a45]
          bg-[#1a1a2e]
          sm:max-h-[calc(100dvh-32px)]
        "
      >
        {/* Header */}

        <header
          className="
            flex w-full shrink-0 items-center
            justify-between
            border-b border-[#2a2a45]
            px-5 pb-[17px] pt-4
          "
        >
          <div className="flex items-center gap-3">
            {/* Back Button */}

            <button
              type="button"
              aria-label="Back to Help Center"
              onClick={onBack}
              className="
                flex size-4 shrink-0
                items-center justify-center
                transition-opacity hover:opacity-70
              "
            >
              <img
                src={`${ICONS}/back.svg`}
                alt=""
              />
            </button>

            {/* GetMfoni Waveform Logo */}

            <div
              className="flex items-end gap-[2px]"
              aria-hidden="true"
            >
              <span className="h-2 w-[3px] rounded-[2px] bg-[#783bdb]" />

              <span className="h-3 w-[3px] rounded-[2px] bg-[#783bdb]" />

              <span className="h-4 w-[3px] rounded-[2px] bg-[#e43dad]" />

              <span className="h-3 w-[3px] rounded-[2px] bg-[#783bdb]" />

              <span className="h-2 w-[3px] rounded-[2px] bg-[#783bdb]" />
            </div>

            <h2 className="text-sm font-bold leading-5 text-white">
              Help Center
            </h2>
          </div>

          {/* Close Button */}

          <button
            type="button"
            aria-label="Close feedback"
            onClick={onClose}
            className="
              flex size-4 shrink-0
              items-center justify-center
              transition-opacity hover:opacity-70
            "
          >
            <img
              src={`${ICONS}/close.svg`}
              alt=""
            />
          </button>
        </header>

        {/* Feedback Form */}

        <div
          className="
            help-center-scrollbar
            min-h-0 flex-1
            overflow-y-auto px-5 py-4
          "
        >
          <FeedbackForm onSubmit={onSubmit} />
        </div>
      </aside>
    </dialog>
  );
}
