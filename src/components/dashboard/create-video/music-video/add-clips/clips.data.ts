
import type {
  VideoClip,
  ClipGroup,
} from "./clips.types";

export const CLIP_IMAGE_PATH =
  "/images/create-video/clips";

export const CLIP_ICON_PATH =
  "/icons/create-video";

export const CLIPS_STORAGE_KEY =
  "getmfoni-selected-video-clips";

export const DRAFT_STORAGE_KEY =
  "getmfoni-music-video-draft";

export const STYLE_STORAGE_KEY =
  "getmfoni-selected-video-style";

export const MUSIC_VIDEO_ROUTE =
  "/dashboard/create-video/music-video";

export const defaultSelectedClips = [
  "city-nights",
  "ocean-waves",
];

export const clipGroups: ClipGroup[] = [
  {
    id: "cinematic",
    title: "Cinematic - Recommended for your style",
  },
  {
    id: "abstract",
    title: "Abstract & Experimental",
  },
  {
    id: "nature",
    title: "Nature & Landscapes",
  },
];

export const videoClips: VideoClip[] = [
  {
    id: "city-nights",
    name: "City Nights",
    duration: "2:30",
    image: `${CLIP_IMAGE_PATH}/city-nights.png`,
    category: "cinematic",
    isPremium: false,
  },
  {
    id: "ocean-waves",
    name: "Ocean Waves",
    duration: "1:45",
    image: `${CLIP_IMAGE_PATH}/ocean-waves.png`,
    category: "cinematic",
    isPremium: false,
  },
  {
    id: "forest-trail",
    name: "Forest Trail",
    duration: "3:12",
    image: `${CLIP_IMAGE_PATH}/forest-trail.png`,
    category: "cinematic",
    isPremium: false,
  },
  {
    id: "desert-sunset",
    name: "Desert Sunset",
    duration: "2:08",
    image: `${CLIP_IMAGE_PATH}/desert-sunset.png`,
    category: "cinematic",
    isPremium: false,
  },
  {
    id: "mountain-peak",
    name: "Mountain Peak",
    duration: "2:45",
    image: `${CLIP_IMAGE_PATH}/mountain-peak.png`,
    category: "cinematic",
    isPremium: false,
  },
  {
    id: "urban-streets",
    name: "Urban Streets",
    duration: "1:50",
    image: `${CLIP_IMAGE_PATH}/urban-streets.png`,
    category: "cinematic",
    isPremium: false,
  },
  {
    id: "neon-grid",
    name: "Neon Grid",
    duration: "2:20",
    image: `${CLIP_IMAGE_PATH}/neon-grid.png`,
    category: "abstract",
    isPremium: false,
  },
  {
    id: "particle-flow",
    name: "Particle Flow",
    duration: "1:55",
    image: `${CLIP_IMAGE_PATH}/particle-flow.png`,
    category: "abstract",
    isPremium: false,
  },
  {
    id: "glitch-effect",
    name: "Glitch Effect",
    duration: "2:10",
    image: `${CLIP_IMAGE_PATH}/glitch-effect.png`,
    category: "abstract",
    isPremium: false,
  },
  {
    id: "light-trails",
    name: "Light Trails",
    duration: "2:40",
    image: `${CLIP_IMAGE_PATH}/light-trails.png`,
    category: "abstract",
    isPremium: false,
  },
  {
    id: "color-burst",
    name: "Color Burst",
    duration: "1:30",
    image: `${CLIP_IMAGE_PATH}/color-burst.png`,
    category: "abstract",
    isPremium: false,
  },
  {
    id: "kaleidoscope",
    name: "Kaleidoscope",
    duration: "2:25",
    image: `${CLIP_IMAGE_PATH}/kaleidoscope.png`,
    category: "abstract",
    isPremium: true,
  },
  {
    id: "northern-lights",
    name: "Northern Lights",
    duration: "3:00",
    image: `${CLIP_IMAGE_PATH}/northern-lights.png`,
    category: "nature",
    isPremium: false,
  },
  {
    id: "starfield",
    name: "Starfield",
    duration: "2:50",
    image: `${CLIP_IMAGE_PATH}/starfield.png`,
    category: "nature",
    isPremium: false,
  },
  {
    id: "waterfall",
    name: "Waterfall",
    duration: "2:15",
    image: `${CLIP_IMAGE_PATH}/waterfall.png`,
    category: "nature",
    isPremium: false,
  },
  {
    id: "storm-clouds",
    name: "Storm Clouds",
    duration: "2:35",
    image: `${CLIP_IMAGE_PATH}/storm-clouds.png`,
    category: "nature",
    isPremium: false,
  },
  {
    id: "lake-reflection",
    name: "Lake Reflection",
    duration: "2:05",
    image: `${CLIP_IMAGE_PATH}/lake-reflection.png`,
    category: "nature",
    isPremium: true,
  },
  {
    id: "sunrise",
    name: "Sunrise",
    duration: "3:20",
    image: `${CLIP_IMAGE_PATH}/sunrise.png`,
    category: "nature",
    isPremium: true,
  },
];

export function durationToSeconds(
  duration: string
): number {
  const [minutes, seconds] = duration
    .split(":")
    .map(Number);

  return minutes * 60 + seconds;
}
