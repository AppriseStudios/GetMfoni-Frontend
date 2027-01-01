
import type {
  VideoStep,
  AudioRequirement,
  MusicVideoTip,
} from "./music-video.types";

export const ICON_PATH = "/icons/create-video";

export const videoSteps: VideoStep[] = [
  { id: 1, label: "Add Audio" },
  { id: 2, label: "Choose Style" },
  { id: 3, label: "Preview & Format" },
  { id: 4, label: "Pay & Download" },
];

/** With Rotor's embed, everything after the upload happens in its creator. */
export const embedSteps: VideoStep[] = [
  { id: 1, label: "Add Audio" },
  { id: 2, label: "Create & Download" },
];

export const previewFeatures = [
  "Use your own music",
  "Choose a visual style",
  "Preview before you pay",
];

export const audioRequirements: AudioRequirement[] = [
  {
    icon: "formats.svg",
    title: "Supported formats",
    description: "MP3, WAV, M4A, AAC, OGG, FLAC, AIFF",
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
    title: "Add your cover art",
    description:
      "Your artwork appears in every video, so use a sharp, square image.",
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
