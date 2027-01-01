import Link from "next/link";
import { Zap } from "lucide-react";

/** Payment happens inside Rotor's creator, so this only points to the price list. */
export default function PricePanel() {
  return (
    <div className="mt-10 rounded-xl border border-[#2a2a45] bg-[#1e1e32] p-4">
      <div className="flex items-center gap-2">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#ec4899,#a855f7)]">
          <Zap size={14} />
        </span>
        <span className="text-sm font-semibold">Videos and plans</span>
      </div>
      <p className="mt-2 text-xs leading-5 text-[#a7a5b2]">
        Buy one video, or subscribe for the year.{" "}
        <Link href="/#pricing" className="text-[#c084fc] hover:text-white">
          See prices
        </Link>
      </p>
    </div>
  );
}
