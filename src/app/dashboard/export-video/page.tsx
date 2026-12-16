import { redirect } from "next/navigation";

// Finished videos are downloaded from the project page. Rotor's API has no export
// settings, so the screen in components/export-video is not used.
export default function ExportVideoPage() {
  redirect("/dashboard/projects");
}
