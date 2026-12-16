import { mediaUrl } from "@/lib/api";
import { formatAge, formatBytes } from "@/lib/format";
import type { Track } from "@/types";
import type {
  MediaFile,
  UploadFilter,
} from "./uploads.types";

export const uploadFilters: UploadFilter[] = [
  {
    name: "All",
    icon: "all.svg",
  },
  {
    name: "Audio",
    icon: "audio.svg",
  },
  {
    name: "Image",
    icon: "image.svg",
  },
];

/** Each track has a song and, normally, its cover art. */
export function toMediaFiles(tracks: Track[]): MediaFile[] {
  return tracks.flatMap((track) => {
    const date = formatAge(track.created_at);
    const artwork = track.artwork_url ? mediaUrl(track.artwork_url) : null;
    const audio: MediaFile = {
      id: `${track.id}:audio`,
      trackId: track.id,
      name: track.name,
      type: "Audio",
      size: formatBytes(track.audio_size),
      date,
      image: artwork ?? "/images/uploads/audio-file.png",
      url: mediaUrl(track.audio_url),
    };
    if (!artwork) return [audio];
    return [
      audio,
      {
        id: `${track.id}:artwork`,
        trackId: track.id,
        name: `${track.name} (cover art)`,
        type: "Image",
        size: formatBytes(track.artwork_size),
        date,
        image: artwork,
        url: artwork,
      },
    ];
  });
}

export const gradientButton = `
  inline-flex items-center justify-center gap-2
  rounded-full
  bg-[linear-gradient(90deg,#a855f7,#ec4899)]
  text-[14px] font-semibold leading-5 text-white
  cursor-pointer transition-all duration-200
  hover:brightness-110 active:scale-[0.98]
  disabled:cursor-not-allowed disabled:opacity-40
`;
