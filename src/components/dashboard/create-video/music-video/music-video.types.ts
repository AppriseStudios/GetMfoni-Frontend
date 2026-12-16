
export interface AudioTrack {
  name: string;
  /** Bytes, or null for tracks saved before sizes were recorded. */
  size: number | null;
  /** Seconds, or 0 when unknown. */
  duration: number;
  url: string;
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

