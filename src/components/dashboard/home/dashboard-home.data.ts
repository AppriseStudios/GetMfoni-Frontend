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
      title: "Clips",
      icon: "clips.svg",
      href: "/dashboard/clips",
    },
    {
      title: "Uploads",
      icon: "uploads.svg",
      href: "/dashboard/uploads",
    },
  ],
  [
    {
      title: "Projects",
      icon: "projects.svg",
      href: "/dashboard/projects",
    },
  ],
  [
    {
      title: "Templates",
      icon: "templates.svg",
      href: "/dashboard/templates",
    },
  ],
  [
    {
      title: "Library",
      icon: "library.svg",
      href: "/dashboard/library",
    },
  ]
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

export const projectFilters = [
  {
    title: "All Projects",
    icon: "all-projects.svg",
  },
  {
    title: "Music Video",
    icon: "filter-music.svg",
  },
  {
    title: "Lyric Video",
    icon: "filter-lyrics.svg",
  },
  {
    title: "Canvas",
    icon: "filter-canvas.svg",
  },
  {
    title: "Album Motion",
    icon: "filter-album.svg",
  },
];

export const initialProjects = [
  {
    id: 1,
    title: "Eclipse",
    type: "Music Video",
    category: "Music Video",
    status: "Rendered",
    statusColor: "#22c55e",
    duration: "03:27",
    image: "eclipse.png",
  },
  {
    id: 2,
    title: "Safe House",
    type: "Lyric Video",
    category: "Lyric Video",
    status: "Rendering (72%)",
    statusColor: "#eab308",
    duration: "02:58",
    image: "safe-house.png",
  },
  {
    id: 3,
    title: "Midnight Drive",
    type: "Spotify Canvas",
    category: "Canvas",
    status: "Completed",
    statusColor: "#22c55e",
    duration: "00:08",
    image: "midnight-drive.png",
  },
  {
    id: 4,
    title: "Nova",
    type: "Album Motion",
    category: "Album Motion",
    status: "Draft",
    statusColor: "#6b7280",
    duration: "00:15",
    image: "nova.png",
  },
  {
    id: 5,
    title: "Out of Time",
    type: "Music Video",
    category: "Music Video",
    status: "Draft",
    statusColor: "#6b7280",
    duration: "03:11",
    image: "out-of-time.png",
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


export type DashboardProject = (typeof initialProjects)[number];
export type DashboardVideoFormat = (typeof videoFormats)[number];
