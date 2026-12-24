import type { Metadata } from "next";

import PreviewEditorLoader from "@/components/editor/PreviewEditorLoader";
import VideoEditor from "@/components/editor/VideoEditor";
import { firstParam, idParam, type SearchParams } from "@/lib/params";

export const metadata: Metadata = {
  title: "Video Editor | GetMfoni",
  description: "Create and customize your music videos.",
};

export default async function EditorPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const trackId = firstParam(params.trackId);
  const styleId = idParam(params.styleId);
  const variantId = idParam(params.variantId);

  if (trackId && styleId && variantId) {
    return <PreviewEditorLoader trackId={trackId} styleId={styleId} variantId={variantId} />;
  }
  return <VideoEditor />;
}
