export const navigationGroups = [
  [
    {
      title: "Dashboard",
      icon: "dashboard.svg",
      href: "/dashboard",
    },
    {
      title: "My Videos",
      icon: "my-videos.svg",
      href: "/dashboard/projects",
    },
    {
      title: "Music",
      icon: "music.svg",
      href: "/dashboard/music",
    },
    {
      title: "Uploads",
      icon: "uploads.svg",
      href: "/dashboard/uploads",
    },
  ],
];

export const videoFormats = [
  {
    title: "Spotify Canvas",
    description: "Create a looping video for your Spotify track",
    image: "spotify-canvas.png",
    icon: "spotify.svg",
    color: "#22c55e",
    type: "spotify-canvas",
  },
  {
    title: "Apple Music Album",
    description: "Animate your album artwork for Apple Music",
    image: "apple-music.png",
    icon: "apple-music.svg",
    color: "#ff3b4e",
    type: "apple-music",
  },
  {
    title: "Music Video",
    description: "Create a full music video with footage and effects",
    image: "music-video.png",
    icon: "video.svg",
    color: "#783bdb",
    type: "music-video",
  },
  {
    title: "Lyric Video",
    description: "Turn your lyrics into a dynamic video",
    image: "lyric-video.png",
    icon: "text.svg",
    color: "#6366f1",
    type: "lyric-video",
  },
  {
    title: "Album Artwork Video",
    description: "Add motion and FX to your artwork",
    image: "album-artwork.png",
    icon: "artwork.svg",
    color: "#db2777",
    type: "album-artwork",
  },
];

export const gradientButton = `
  inline-flex items-center justify-center
  gap-2 rounded-full
  bg-[linear-gradient(90deg,#a855f7_0%,#ec4899_100%)]
  text-[14px] font-semibold leading-5
  text-white transition-all duration-200
  hover:brightness-110 active:scale-[0.98]
`;


export type DashboardVideoFormat = (typeof videoFormats)[number];
