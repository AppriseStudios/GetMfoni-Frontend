
"use client";

import { CLIP_ICON_PATH } from "./clips.data";

interface AddClipsFooterProps {
  onBack: () => void;
  onContinue: () => void;
  disabled?: boolean;
}

export default function AddClipsFooter({
  onBack,
  onContinue,
  disabled = false,
}: AddClipsFooterProps) {
  return (
    <footer
      className="
        flex w-full flex-col-reverse
        justify-end gap-3
        border-t border-[#2a2a45]
        pt-[17px]
        sm:flex-row sm:items-center
      "
    >
      {/* Back Button */}

      <button
        type="button"
        onClick={onBack}
        className="
          inline-flex cursor-pointer
          items-center justify-center
          gap-2 rounded-full
          border border-[#2a2a45]
          px-[21px] py-[10px]
          text-sm font-semibold text-white
          transition-colors
          hover:border-[#a855f7]
          hover:bg-[#1e1e32]
        "
      >
        <img
          src={`${CLIP_ICON_PATH}/clip-back.svg`}
          alt=""
        />

        Back
      </button>

      {/* Continue Button */}

      <button
        type="button"
        disabled={disabled}
        onClick={onContinue}
        className="
          inline-flex cursor-pointer
          items-center justify-center
          gap-2 rounded-full
          bg-[linear-gradient(90deg,#a855f7,#ec4899)]
          px-6 py-[10px]
          text-sm font-semibold text-white
          transition-opacity
          hover:opacity-90
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        Continue to Edit &amp; Review

        <img
          src={`${CLIP_ICON_PATH}/clip-continue.svg`}
          alt=""
        />
      </button>
    </footer>
  );
}
