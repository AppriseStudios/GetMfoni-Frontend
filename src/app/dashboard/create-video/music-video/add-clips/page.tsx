import { redirect } from "next/navigation";

// Rotor's API has no clip selection, so this step is not part of the flow.
// The screen is kept in components/dashboard/create-video/music-video/add-clips.
export default function AddClipsPage() {
  redirect("/dashboard/create-video/music-video");
}
