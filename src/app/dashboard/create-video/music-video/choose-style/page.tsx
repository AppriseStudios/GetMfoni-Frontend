import { redirect } from "next/navigation";

import ChooseStylePageClient from "@/components/dashboard/create-video/music-video/choose-style/ChooseStylePageClient";
import { firstParam, idParam, type SearchParams } from "@/lib/params";

export default async function ChooseStylePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const trackId = firstParam(params.trackId);
  if (!trackId) redirect("/dashboard/create-video/music-video");

  return <ChooseStylePageClient trackId={trackId} styleId={idParam(params.styleId)} />;
}
