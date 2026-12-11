
"use client";

import {
  ICON_PATH,
  gradientButton,
} from "../music-video.data";

interface ChooseStyleFooterProps {
  onBack: () => void;
  onContinue: () => void;
  disabled?: boolean;
}

export default function ChooseStyleFooter({
  onBack,
  onContinue,
  disabled = false,
}: ChooseStyleFooterProps) {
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
          items-center justify-center gap-2
          rounded-full border
          border-[#2a2a45]
          px-5 py-[10px]
          text-sm font-semibold text-white
          transition-all duration-200
          hover:border-[#a855f7]
          hover:bg-[#1e1e32]
        "
      >
        <img
          src={`${ICON_PATH}/style-back.svg`}
          alt=""
          className="block"
        />

        Back
      </button>

      {/* Continue Button */}

      <button
        type="button"
        disabled={disabled}
        onClick={onContinue}
        className={`${gradientButton} px-6 py-[10px]`}
      >
        Continue to Add Clips

        <img
          src={`${ICON_PATH}/continue.svg`}
          alt=""
          className="block"
        />
      </button>
    </footer>
  );
}
