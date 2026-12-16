import { redirect } from "next/navigation";
import CreateVideoFormatNotice from "@/components/dashboard/create-video/CreateVideoFormatNotice";

export default async function CreateVideoPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const audioId = params.audioId;
  const formatType = Array.isArray(params.type)
    ? params.type[0]
    : params.type;
  const selectedAudioId = Array.isArray(audioId) ? audioId[0] : audioId;

  if (selectedAudioId) {
    redirect(
      `/dashboard/create-video/music-video?audioId=${encodeURIComponent(selectedAudioId)}`,
    );
  }

  if (!formatType || formatType === "music-video") {
    redirect("/dashboard/create-video/music-video");
  }

  const formatNames: Record<string, string> = {
    "spotify-canvas": "Spotify Canvas",
    "apple-music": "Apple Music Album",
    "lyric-video": "Lyric Video",
    "album-artwork": "Album Artwork Video",
  };

  return <CreateVideoFormatNotice format={formatNames[formatType] ?? "This format"} />;
}
