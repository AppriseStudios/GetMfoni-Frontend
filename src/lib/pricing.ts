import type { VideoType } from "@/lib/rotor";

/**
 * Prices in USD from the client brief of 31 December 2026. Payment happens in
 * Rotor's checkout, so these must match what it charges: compare before publishing.
 */
export const yearlyPlans = [
  { name: "Artist Unlimited Pro", price: "$59.99" },
  { name: "Artist Unlimited Video", price: "$49.99" },
  { name: "Artist Unlimited Streaming", price: "$39.99" },
];

export const singleVideos: { name: string; price: string; type: VideoType }[] = [
  { name: "Spotify Canvas", price: "$4.99", type: "spotify-canvas" },
  { name: "Apple Music Motion Art", price: "$4.99", type: "apple-music" },
  { name: "Album Art Video", price: "$9.99", type: "album-artwork" },
  { name: "Lyric Video", price: "$9.99", type: "lyric-video" },
  { name: "Music Video", price: "$9.99", type: "music-video" },
];
