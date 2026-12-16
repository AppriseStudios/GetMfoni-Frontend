
"use client";

import {
  ICON_PATH,
  gradientButton,
} from "./music-video.data";

interface MusicVideoFooterProps {
  canContinue: boolean;
  loading?: boolean;
  onSaveDraft: () => void;
  onContinue: () => void;
}

export default function MusicVideoFooter({
  canContinue,
  loading = false,
  onSaveDraft,
  onContinue,
}: MusicVideoFooterProps) {
  return (
    <footer
      className="
        flex w-full flex-col-reverse
        justify-end gap-3
        border-t border-[#2a2a45]
        pt-4
        sm:flex-row sm:items-center
      "
    >
      {/* Save as Draft */}

      <button
        type="button"
        disabled={!canContinue || loading}
        onClick={onSaveDraft}
        className="
          inline-flex cursor-pointer
          items-center justify-center
          gap-2 rounded-full
          border border-[#2a2a45]
          px-5 py-[10px]
          text-sm font-semibold text-white
          transition-colors
          hover:border-[#a855f7]
          hover:bg-[#1e1e32]
          disabled:opacity-50
        "
      >
        <img
          src={`${ICON_PATH}/draft.svg`}
          alt=""
        />

        Save as Draft
      </button>

      {/* Continue */}

      <button
        type="button"
        disabled={!canContinue || loading}
        onClick={onContinue}
        className={`${gradientButton} px-6 py-[10px]`}
      >
        Continue to Choose Style

        <img
          src={`${ICON_PATH}/continue.svg`}
          alt=""
        />
      </button>
    </footer>
  );
}
