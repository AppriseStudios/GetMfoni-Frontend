import type { ReactNode } from "react";
import { X } from "lucide-react";

interface ExportDialogProps {
  labelledBy: string;
  size?: "sm" | "md";
  children: ReactNode;
  onClose: () => void;
  centered?: boolean;
}

export default function ExportDialog({
  labelledBy,
  size = "md",
  children,
  onClose,
  centered = false,
}: ExportDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`relative w-full rounded-2xl border border-[#2a2a45] bg-[#1e1e32] p-6 ${size === "sm" ? "max-w-sm" : "max-w-md"} ${centered ? "text-center" : ""}`}
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="absolute right-4 top-4 text-[#a7a5b2]"
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </div>
  );
}
