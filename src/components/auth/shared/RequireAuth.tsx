"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { LoadingBox } from "@/components/ui/Feedback";
import { useSession } from "@/lib/session";

/** Shows its children only to signed-in users. The API checks the token on every request. */
export default function RequireAuth({ children }: { children: ReactNode }) {
  const session = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session === null) {
      const here = window.location.pathname + window.location.search;
      router.replace(`/signin?next=${encodeURIComponent(here)}`);
    }
  }, [session, router]);

  if (!session) {
    return (
      <div className="flex min-h-dvh items-center bg-[#12121f]">
        <LoadingBox label="Loading..." />
      </div>
    );
  }

  return children;
}
