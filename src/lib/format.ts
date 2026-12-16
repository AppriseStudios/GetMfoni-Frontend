import type { Price } from "@/types";

export function formatMoney({ amount_cents, currency }: Pick<Price, "amount_cents" | "currency">) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount_cents / 100);
}

/** "16x9" (Rotor) to "16:9". */
export function formatRatio(ratio: string) {
  return ratio.replace("x", ":");
}

export function formatBytes(bytes: number | null) {
  if (bytes === null) return "Size unknown";
  if (bytes >= 1024 ** 2) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function daysSince(date: string) {
  return Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 86_400_000));
}

export function formatAge(date: string) {
  const days = daysSince(date);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
