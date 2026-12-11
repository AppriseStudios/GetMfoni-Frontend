
export interface AudioTrack {
  id: string;
  name: string;
  size: number;
  duration: number;
  url: string;
  source: "upload" | "library";
}

export interface VideoStep {
  id: number;
  label: string;
}

export interface AudioRequirement {
  icon: string;
  title: string;
  description: string;
}

export interface MusicVideoTip {
  icon: string;
  title: string;
  description: string;
}

export interface MusicVideoDraft {
  type: "music-video";
  step: number;
  track: Omit<AudioTrack, "url"> | null;
  updatedAt: string;
}
