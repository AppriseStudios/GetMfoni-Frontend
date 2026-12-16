"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import { setSession, useSession } from "@/lib/session";

export default function AccountMenu() {
  const session = useSession();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const user = session?.user;
  const label = user?.name || user?.email || "";

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-label="Account menu"
        aria-expanded={open}
        onClick={() => setOpen((previous) => !previous)}
        className="flex cursor-pointer items-center gap-2"
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,#a855f7,#ec4899)] text-sm font-bold uppercase text-white">
          {label.charAt(0)}
        </span>
        <ChevronDown size={16} className="hidden sm:block" />
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-[220px] rounded-xl border border-[#2a2a45] bg-[#1e1e32] p-1.5 shadow-xl">
          <div className="px-3 py-2.5">
            {user?.name && <p className="truncate text-sm font-semibold">{user.name}</p>}
            <p className="truncate text-xs text-[#a7a5b2]">{user?.email}</p>
          </div>
          <div className="my-1 h-px bg-[#30303d]" />
          <button
            type="button"
            onClick={() => setSession(null)}
            className="block w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm text-red-400 hover:bg-red-500/10"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
