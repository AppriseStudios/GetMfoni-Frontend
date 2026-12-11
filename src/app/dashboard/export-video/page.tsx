
import type { Metadata } from "next";

import ExportVideo from "@/components/export-video/ExportVideo";

export const metadata: Metadata = {
  title: "Export Video | GetMfoni",
  description:
    "Export your music video in your preferred format, resolution and quality.",
};

export default function ExportVideoPage() {
  return <ExportVideo />;
}
