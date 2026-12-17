
"use client";

import { useState } from "react";
import { CircleHelp } from "lucide-react";

import HelpCenterSidebar from "./HelpCenterSidebar";
import FeedbackSidebar from "../feedback/FeedbackSidebar";

import type {
  FeedbackData,
} from "../feedback/FeedbackForm";

type ActivePanel = "help" | "feedback" | null;

interface HelpCenterButtonProps {
  className?: string;
  onOpen?: () => void;
  onFeedbackSubmit?: (
    data: FeedbackData
  ) => Promise<void>;
}

export default function HelpCenterButton({
  className,
  onOpen,
  onFeedbackSubmit,
}: HelpCenterButtonProps) {
  const [activePanel, setActivePanel] =
    useState<ActivePanel>(null);

  const closePanel = () => {
    setActivePanel(null);
  };

  return (
    <>
      {/* Help Center Trigger */}

      <button
        type="button"
        aria-label="Open Help Center"
        aria-haspopup="dialog"
        aria-expanded={activePanel !== null}
        onClick={() => {
          onOpen?.();
          setActivePanel("help");
        }}
        className={className ?? `
          flex items-center justify-center
          gap-2 rounded-full
          border border-[#2a2a45]
          px-4 py-2.5 text-sm
          font-medium text-white
          transition-colors hover:bg-[#252538]
        `}
      >
        <CircleHelp size={18} />

        <span>Help Center</span>
      </button>

      {/* Help Center Sidebar */}

      <HelpCenterSidebar
        isOpen={activePanel === "help"}
        onClose={closePanel}
        onFeedback={() =>
          setActivePanel("feedback")
        }
      />

      {/* Feedback Sidebar */}

      <FeedbackSidebar
        isOpen={activePanel === "feedback"}
        onClose={closePanel}
        onBack={() => setActivePanel("help")}
        onSubmit={onFeedbackSubmit}
      />
    </>
  );
}
