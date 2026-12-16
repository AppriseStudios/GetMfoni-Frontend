"use client";

import { ICON_PATH, gradientButton } from "./music-video.data";

export default function WizardFooter({
  continueLabel,
  disabled = false,
  onBack,
  onContinue,
}: {
  continueLabel: string;
  disabled?: boolean;
  onBack: () => void;
  onContinue: () => void;
}) {
  return (
    <footer className="flex w-full flex-col-reverse justify-end gap-3 border-t border-[#2a2a45] pt-[17px] sm:flex-row sm:items-center">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#2a2a45] px-5 py-[10px] text-sm font-semibold text-white transition-all duration-200 hover:border-[#a855f7] hover:bg-[#1e1e32]"
      >
        <img src={`${ICON_PATH}/style-back.svg`} alt="" className="block" />
        Back
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={onContinue}
        className={`${gradientButton} px-6 py-[10px]`}
      >
        {continueLabel}
        <img src={`${ICON_PATH}/continue.svg`} alt="" className="block" />
      </button>
    </footer>
  );
}
