
"use client";

import { useEffect } from "react";

import {
  X,
  Crown,
  Lock,
  Check,
} from "lucide-react";

import type { Clip } from "./clips.types";
import { gradientButton } from "./clips.data";

interface UpgradeModalProps {
  clip: Clip;
  onClose: () => void;
  onUpgrade: () => void;
}

export default function UpgradeModal({
  clip,
  onClose,
  onUpgrade,
}: UpgradeModalProps) {
  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="
        fixed inset-0 z-[100] flex
        items-center justify-center
        bg-black/75 p-4 backdrop-blur-sm
      "
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="upgrade-title"
        onClick={(event) =>
          event.stopPropagation()
        }
        className="
          relative max-h-[90dvh] w-full
          max-w-[420px] overflow-y-auto
          rounded-[20px] border
          border-[#2a2a45] bg-[#16162a]
          p-6 text-white shadow-2xl sm:p-8
        "
      >
        <button
          type="button"
          autoFocus
          aria-label="Close upgrade modal"
          onClick={onClose}
          className="
            absolute right-4 top-4
            flex size-8 cursor-pointer
            items-center justify-center
            rounded-full bg-[#252538]
            text-[#a7a5b2] hover:text-white
          "
        >
          <X size={18} />
        </button>

        <div className="flex flex-col items-center text-center">
          <div
            className="
              flex size-16 items-center
              justify-center rounded-2xl
              bg-[#783bdb]/20
            "
          >
            <Lock
              size={28}
              className="text-[#c084fc]"
            />
          </div>

          <h2
            id="upgrade-title"
            className="mt-5 text-[22px] font-bold"
          >
            Unlock Premium Clips
          </h2>

          <p
            className="
              mt-3 text-sm leading-6
              text-[#a7a5b2]
            "
          >
            {clip.title} is a premium stock clip.
            Upgrade your plan to unlock access.
          </p>
        </div>

        <div
          className="
            my-6 flex flex-col gap-3
            rounded-[14px] border
            border-[#2a2a45]
            bg-[#1e1e32] p-4
          "
        >
          {[
            "Access premium stock clips",
            "Explore more creative content",
            "Use premium clips in your videos",
          ].map((feature) => (
            <div
              key={feature}
              className="
                flex items-center gap-3
                text-[13px] text-[#a7a5b2]
              "
            >
              <Check
                size={16}
                className="shrink-0 text-[#c084fc]"
              />

              {feature}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onUpgrade}
          className={`${gradientButton} w-full`}
        >
          <Crown size={17} />
          Upgrade Plan
        </button>

        <button
          type="button"
          onClick={onClose}
          className="
            mt-3 w-full cursor-pointer
            py-2 text-sm text-[#a7a5b2]
            hover:text-white
          "
        >
          Maybe Later
        </button>
      </div>
    </div>
  );
}
