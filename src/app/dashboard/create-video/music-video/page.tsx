import MusicVideoPageClient from "@/components/dashboard/create-video/music-video/MusicVideoPageClient";
import { firstParam, type SearchParams } from "@/lib/params";

export default async function MusicVideoPage({ searchParams }: { searchParams: SearchParams }) {
  const { audioId } = await searchParams;
  return <MusicVideoPageClient audioId={firstParam(audioId)} />;
}
