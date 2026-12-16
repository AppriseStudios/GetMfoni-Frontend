import { redirect } from "next/navigation";

import PreviewFormatPageClient from "@/components/dashboard/create-video/music-video/preview-format/PreviewFormatPageClient";
import { firstParam, idParam, type SearchParams } from "@/lib/params";

export default async function PreviewFormatPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const trackId = firstParam(params.trackId);
  const styleId = idParam(params.styleId);
  if (!trackId) redirect("/dashboard/create-video/music-video");
  if (!styleId) {
    redirect(
      `/dashboard/create-video/music-video/choose-style?trackId=${encodeURIComponent(trackId)}`,
    );
  }

  return <PreviewFormatPageClient trackId={trackId} styleId={styleId} />;
}
