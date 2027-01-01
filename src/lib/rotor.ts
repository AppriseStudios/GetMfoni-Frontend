import { CreationFlow, RotorVideosClient } from "@rotorvideos/iframe";

import { api } from "@/lib/api";
import type { Track } from "@/types";

/** The `type` in /dashboard/create-video?type=..., and the Rotor flow it opens. */
export const videoTypes = {
  "music-video": { name: "Music Video", flow: CreationFlow.rotor },
  "lyric-video": { name: "Lyric Video", flow: CreationFlow.lyrics },
  "spotify-canvas": { name: "Spotify Canvas", flow: CreationFlow.canvas },
  "apple-music": { name: "Apple Music Motion Art", flow: CreationFlow.motion },
  "album-artwork": { name: "Album Art Video", flow: CreationFlow.artwork },
} as const;

export type VideoType = keyof typeof videoTypes;

export function toVideoType(value: string | undefined): VideoType {
  return value && Object.hasOwn(videoTypes, value) ? (value as VideoType) : "music-video";
}

// One client per page, as Rotor asks. It owns the full-screen overlay.
let client: RotorVideosClient | null = null;

interface OpenOptions {
  /** The artist's tracks that Rotor may use. */
  tracks: Track[];
  /** Start a video from this track. Without it, Rotor shows the artist's videos. */
  create?: { trackId: string; type: VideoType };
  onClose?: () => void;
  onError?: (message: string) => void;
}

/** Open Rotor's creator, which also handles payment, rendering and downloads. */
export async function openRotor({ tracks, create, onClose, onError }: OpenOptions) {
  const { client_id } = await api.rotorSession();
  client ??= new RotorVideosClient();
  client.init({
    authConfig: {
      clientId: client_id,
      // Called again whenever Rotor needs a fresh token.
      getToken: async () => (await api.rotorSession()).access_token,
    },
    mediaAssets: tracks.map((track) => ({
      id: track.id,
      providerName: "getmfoni",
      trackName: track.name,
      artistName: track.artist_name || "Unknown artist",
      // Rotor's servers download these, so they use the backend's public address.
      audioUrl: track.audio_url,
      artworkUrl: track.artwork_url ?? undefined,
    })),
  });
  client.open(
    create
      ? { providerReferenceId: create.trackId, initialFlow: videoTypes[create.type].flow }
      : {},
    { onClose: () => onClose?.(), onError },
  );
}

/** Close the creator, for example when the artist leaves the page. */
export function closeRotor() {
  client?.close();
}
