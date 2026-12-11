import { X } from "lucide-react";

interface ExportStatusMessageProps {
  message: string;
  onDismiss: () => void;
}

export default function ExportStatusMessage({
  message,
  onDismiss,
}: ExportStatusMessageProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-5 right-5 z-50 flex max-w-[calc(100vw-40px)] items-center gap-4 rounded-xl border border-[#2a2a45] bg-[#242438] px-4 py-3 text-sm shadow-xl"
    >
      {message}
      <button type="button" aria-label="Dismiss message" onClick={onDismiss}>
        <X size={16} />
      </button>
    </div>
  );
}
