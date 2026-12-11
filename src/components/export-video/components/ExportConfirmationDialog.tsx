import { Download } from "lucide-react";

import ExportDialog from "./ExportDialog";
import type { ExportConfig, ExportProject } from "../export.types";

interface ExportConfirmationDialogProps {
  project: ExportProject;
  config: ExportConfig;
  exportCost: number;
  onClose: () => void;
  onSave: () => void;
}

export default function ExportConfirmationDialog({
  project,
  config,
  exportCost,
  onClose,
  onSave,
}: ExportConfirmationDialogProps) {
  const summary = [
    ["Video", project.title],
    ["Format", config.format],
    ["Resolution", config.resolution],
    ["Aspect Ratio", config.aspectRatio],
    ["Quality", config.quality],
    ["Export Cost", `${exportCost} Credits`],
  ];

  return (
    <ExportDialog labelledBy="export-modal-title" onClose={onClose}>
      <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-[#a855f7] to-[#ec4899]">
        <Download size={25} />
      </div>
      <h2 id="export-modal-title" className="text-center text-xl font-bold">
        Export Your Video
      </h2>
      <p className="mt-2 text-center text-sm text-[#a7a5b2]">
        Review your selected export settings.
      </p>
      <div className="mt-6 space-y-3 rounded-xl border border-[#2a2a45] bg-[#16162a] p-4 text-sm">
        {summary.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <span className="text-[#a7a5b2]">{label}</span>
            <span className="text-right font-medium">{value}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs leading-5 text-[#a7a5b2]">
        Rendering is not connected yet. No credits will be deducted.
      </p>
      <button
        type="button"
        onClick={onSave}
        className="mt-5 h-12 w-full rounded-full bg-gradient-to-r from-[#a855f7] to-[#ec4899] text-sm font-semibold"
      >
        Save Export Settings
      </button>
    </ExportDialog>
  );
}
