
import type { Metadata } from "next";

import VideoEditor from "@/components/editor/VideoEditor";

export const metadata: Metadata = {
  title: "Video Editor | GetMfoni",
  description: "Create and customize your music videos.",
};

export default function EditorPage() {
  return <VideoEditor />;
}
