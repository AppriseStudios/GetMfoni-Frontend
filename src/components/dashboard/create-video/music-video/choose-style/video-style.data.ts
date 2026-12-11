
import type { VideoStyle } from "./video-style.types";

const IMAGE_PATH = "/images/create-video/styles";

export const STYLE_STORAGE_KEY =
  "getmfoni-selected-video-style";

export const videoStyles: VideoStyle[] = [
  {
    id: "cinematic",
    name: "Cinematic",
    description: "Professional cinematic look",
    image: `${IMAGE_PATH}/cinematic.png`,
    category: "popular",
  },
  {
    id: "neon",
    name: "Neon",
    description: "Vibrant neon and glow effects",
    image: `${IMAGE_PATH}/neon.png`,
    category: "popular",
  },
  {
    id: "abstract",
    name: "Abstract",
    description: "Geometric and abstract visuals",
    image: `${IMAGE_PATH}/abstract.png`,
    category: "popular",
  },
  {
    id: "retro",
    name: "Retro",
    description: "80s and 90s inspired aesthetic",
    image: `${IMAGE_PATH}/retro.png`,
    category: "popular",
  },
  {
    id: "nature",
    name: "Nature",
    description: "Natural landscapes and elements",
    image: `${IMAGE_PATH}/nature.png`,
    category: "popular",
  },
  {
    id: "glitch",
    name: "Glitch",
    description: "Digital glitch and VHS effects",
    image: `${IMAGE_PATH}/glitch.png`,
    category: "more",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean and minimalist design",
    image: `${IMAGE_PATH}/minimal.png`,
    category: "more",
  },
  {
    id: "dark",
    name: "Dark",
    description: "Moody and atmospheric vibes",
    image: `${IMAGE_PATH}/dark.png`,
    category: "more",
  },
  {
    id: "surreal",
    name: "Surreal",
    description: "Dreamlike and surreal imagery",
    image: `${IMAGE_PATH}/surreal.png`,
    category: "more",
  },
  {
    id: "urban",
    name: "Urban",
    description: "Street art and urban culture",
    image: `${IMAGE_PATH}/urban.png`,
    category: "more",
  },
];

export const popularStyles = videoStyles.filter(
  (style) => style.category === "popular"
);

export const moreStyles = videoStyles.filter(
  (style) => style.category === "more"
);
