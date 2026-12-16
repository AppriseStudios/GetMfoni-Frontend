"use client";

import { useEffect } from "react";
import { AlertCircle, CheckCircle2, Loader2, X } from "lucide-react";

import { errorMessage } from "@/lib/api";

export function LoadingBox({ label }: { label: string }) {
  return (
    <div
      role="status"
      className="flex min-h-[240px] w-full flex-col items-center justify-center gap-3 text-sm text-[#a7a5b2]"
    >
      <Loader2 size={32} className="animate-spin text-[#a855f7]" />
      {label}
    </div>
  );
}

export function ErrorBox({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="flex w-full items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
    >
      <AlertCircle size={18} className="shrink-0" />
      <p className="min-w-0 flex-1 break-words">
        {typeof error === "string" ? error : errorMessage(error)}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="shrink-0 cursor-pointer font-semibold text-white hover:underline"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function Toast({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDismiss, 4000);
    return () => clearTimeout(timer);
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-6 right-4 z-[120] flex max-w-[calc(100%-32px)] items-center gap-3 rounded-xl border border-[#2a2a45] bg-[#1e1e32] px-4 py-3 text-sm text-white shadow-xl sm:right-6"
    >
      <CheckCircle2 size={20} className="shrink-0 text-[#22c55e]" />
      <span>{message}</span>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={onDismiss}
        className="cursor-pointer text-[#a7a5b2] hover:text-white"
      >
        <X size={16} />
      </button>
    </div>
  );
}
