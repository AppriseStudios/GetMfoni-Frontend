import { Crown } from "lucide-react";

import ExportDialog from "./ExportDialog";

export default function UpgradeDialog({ onClose }: { onClose: () => void }) {
  return (
    <ExportDialog
      labelledBy="upgrade-modal-title"
      size="sm"
      centered
      onClose={onClose}
    >
      <Crown size={36} className="mx-auto mb-4 text-[#ec4899]" />
      <h2 id="upgrade-modal-title" className="text-xl font-bold">
        Upgrade to Pro
      </h2>
      <p className="mt-3 text-sm leading-6 text-[#a7a5b2]">
        Unlock 4K video exports with the Pro plan.
      </p>
      <button
        type="button"
        onClick={onClose}
        className="mt-6 h-11 w-full rounded-full border border-[#2a2a45] bg-[#242438] text-sm font-semibold"
      >
        Continue with Free Plan
      </button>
    </ExportDialog>
  );
}
