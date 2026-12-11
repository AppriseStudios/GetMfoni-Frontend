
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
    name: "Video",
    icon: "video.svg",
  },
  {
    name: "Image",
    icon: "image.svg",
  },
];

export const initialUploads: MediaFile[] = [
  {
    id: "1",
    name: "Midnight Echo",
    type: "Audio",
    size: "52 MB",
    date: "2 days ago",
    image: "/images/uploads/audio-file.png",
  },
  {
    id: "2",
    name: "Summer Vibes",
    type: "Audio",
    size: "38 MB",
    date: "1 week ago",
    image: "/images/uploads/audio-file.png",
  },
  {
    id: "3",
    name: "Concert Footage",
    type: "Video",
    size: "1.2 GB",
    date: "3 days ago",
    image: "/images/uploads/concert-footage.png",
  },
  {
    id: "4",
    name: "Album Cover",
    type: "Image",
    size: "8.5 MB",
    date: "1 day ago",
    image: "/images/uploads/album-cover.png",
  },
  {
    id: "5",
    name: "Promotional Video",
    type: "Video",
    size: "650 MB",
    date: "5 days ago",
    image: "/images/uploads/promotional-video.png",
  },
  {
    id: "6",
    name: "Beat Track",
    type: "Audio",
    size: "22 MB",
    date: "1 week ago",
    image: "/images/uploads/beat-track.png",
  },
  {
    id: "7",
    name: "Live Session",
    type: "Video",
    size: "890 MB",
    date: "2 weeks ago",
    image: "/images/uploads/live-session.png",
  },
  {
    id: "8",
    name: "Artwork Variant",
    type: "Image",
    size: "5.3 MB",
    date: "3 weeks ago",
    image: "/images/uploads/artwork-variant.png",
  },
];

export const gradientButton = `
  inline-flex items-center justify-center gap-2
  rounded-full
  bg-[linear-gradient(90deg,#a855f7,#ec4899)]
  text-[14px] font-semibold leading-5 text-white
  cursor-pointer transition-all duration-200
  hover:brightness-110 active:scale-[0.98]
  disabled:cursor-not-allowed disabled:opacity-40
`;

export function formatFileSize(bytes: number) {
  if (bytes >= 1024 ** 3) {
    return `${(bytes / 1024 ** 3).toFixed(1)} GB`;
  }

  if (bytes >= 1024 ** 2) {
    return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
  }

  if (bytes >= 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${bytes} B`;
}
