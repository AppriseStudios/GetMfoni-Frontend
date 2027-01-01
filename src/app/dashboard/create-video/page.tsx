import MusicVideoPageClient from "@/components/dashboard/create-video/music-video/MusicVideoPageClient";
import { firstParam, type SearchParams } from "@/lib/params";

export default async function CreateVideoPage({ searchParams }: { searchParams: SearchParams }) {
  const { type, audioId } = await searchParams;
  const typeParam = firstParam(type);
  const trackId = firstParam(audioId);
  // The key starts a clean form when the artist switches format or track.
  return <MusicVideoPageClient key={`${typeParam}:${trackId}`} type={typeParam} audioId={trackId} />;
}
