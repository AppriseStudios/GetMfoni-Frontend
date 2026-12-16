"use client";

import { Zap } from "lucide-react";

import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { formatMoney } from "@/lib/format";

/** Videos are paid for one at a time; there are no plans or credits. */
export default function PricePanel() {
  const { data: price } = useApi("price", api.price);
  if (!price) return null;

  return (
    <div className="mt-10 rounded-xl border border-[#2a2a45] bg-[#1e1e32] p-4">
      <div className="flex items-center gap-2">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#ec4899,#a855f7)]">
          <Zap size={14} />
        </span>
        <span className="text-sm font-semibold">{formatMoney(price)} per video</span>
      </div>
      <p className="mt-2 text-xs leading-5 text-[#a7a5b2]">
        Previews are free. Pay only for the videos you download.
      </p>
    </div>
  );
}
