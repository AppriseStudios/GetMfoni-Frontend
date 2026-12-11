
import type {
  VideoStep,
  AudioRequirement,
  MusicVideoTip,
} from "./music-video.types";

export const ICON_PATH = "/icons/create-video";

export const MAX_FILE_SIZE = 150 * 1024 * 1024;

export const MAX_DURATION = 10 * 60;

export const SUPPORTED_FORMATS = [
  "mp3",
  "ogg",
  "wav",
  "aac",
  "flac",
  "aiff",
  "aif",
];

export const AUDIO_ACCEPT = SUPPORTED_FORMATS
  .map((format) => `.${format}`)
  .join(",");

export const videoSteps: VideoStep[] = [
  { id: 1, label: "Add Audio" },
  { id: 2, label: "Choose Style" },
  { id: 3, label: "Add Clips" },
  { id: 4, label: "Edit & Review" },
];

export const previewFeatures = [
  "Use your own music",
  "Choose a visual style",
  "Add clips & edit",
];

export const audioRequirements: AudioRequirement[] = [
  {
    icon: "formats.svg",
    title: "Supported formats",
    description: "MP3, OGG, WAV, AAC, FLAC, AIFF",
  },
  {
    icon: "clock.svg",
    title: "Max duration",
    description: "10 minutes",
  },
  {
    icon: "file-size.svg",
    title: "Max file size",
    description: "150 MB",
  },
];

export const musicVideoTips: MusicVideoTip[] = [
  {
    icon: "audio-quality.svg",
    title: "Use a high-quality audio file",
    description: "WAV or FLAC gives the best results.",
  },
  {
    icon: "analyse.svg",
    title: "We analyse your track",
    description:
      "Beats, tempo and energy are used to match the best visuals.",
  },
  {
    icon: "clips.svg",
    title: "Add the right clips",
    description:
      "Mix stock footage and your own footage for a unique look.",
  },
];

export const gradientButton = `
  inline-flex cursor-pointer items-center
  justify-center gap-2 rounded-full
  bg-[linear-gradient(90deg,#a855f7,#ec4899)]
  text-sm font-semibold text-white
  transition-all duration-200
  hover:brightness-110
  active:scale-[0.98]
  disabled:cursor-not-allowed
  disabled:opacity-50
`;

export function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(
    remaining
  ).padStart(2, "0")}`;
}

export function formatFileSize(bytes: number) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
