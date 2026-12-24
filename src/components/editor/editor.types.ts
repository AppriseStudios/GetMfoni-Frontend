
export type EditorTool =
  | "Media"
  | "Text"
  | "Filters"
  | "Effects"
  | "Transitions"
  | "Resize"
  | "Audio";

export type MediaTab =
  | "Library"
  | "Uploads"
  | "My Clips";

export type AdjustmentTab =
  | "Adjustments"
  | "Color";

export type AspectRatio =
  | "16:9"
  | "9:16"
  | "1:1"
  | "4:5";

export interface MediaClip {
  id: string;
  name: string;
  /** A still picture: the clip itself for pictures, a thumbnail for videos. */
  image: string;
  /** Seconds. For a video, the length of the source file. */
  duration: number;
  videoUrl?: string;
  /** For an audio file. */
  audioUrl?: string;
  /** Set for files the user uploaded: the key of the file in the browser's storage. */
  uploadId?: string;
  kind?: "video" | "image" | "audio";
}

export type FilterName =
  | "none"
  | "bw"
  | "sepia"
  | "vintage"
  | "warm"
  | "cool"
  | "dramatic"
  | "faded"
  | "vivid";

export type EffectName =
  | "none"
  | "zoom-in"
  | "zoom-out"
  | "pan"
  | "shake"
  | "pulse"
  | "blur";

export type TransitionName =
  | "none"
  | "fade"
  | "fade-black"
  | "slide-left"
  | "slide-up"
  | "zoom"
  | "wipe";

export interface ClipTransition {
  type: TransitionName;
  /** Seconds, from the start of the clip. */
  duration: number;
}

export interface TimelineClip extends MediaClip {
  timelineId: string;
  start: number;
  length: number;
  sourceOffset?: number;
  speed?: number;
  reversed?: boolean;
  filter?: FilterName;
  effect?: EffectName;
  /** How this clip comes in, from whatever plays before it. */
  transition?: ClipTransition;
}

export interface TextLayer {
  id: string;
  text: string;
  start: number;
  duration: number;
}

export interface Adjustments {
  brightness: number;
  contrast: number;
  saturation: number;
  hue: number;
  vignette: number;
  sharpness: number;
}

export type AdjustmentKey = keyof Adjustments;

/** A sound on the audio lane: the song, or an audio file the user added. */
export interface AudioClip {
  id: string;
  name: string;
  url: string;
  /** Set for files the user uploaded: the key of the file in the browser's storage. */
  uploadId?: string;
  /** The track's own song, which comes from the server. */
  song?: boolean;
  /** Length of the whole file, in seconds. */
  duration: number;
  /** Where the sound starts on the timeline, in seconds. */
  start: number;
  /** How long it plays, in seconds. */
  length: number;
  /** Where in the file it starts, in seconds; set by trimming its start. */
  sourceOffset: number;
  /** 0 to 100. */
  volume: number;
}

/** An older draft's single song lane; read once and turned into an AudioClip. */
export interface MusicTrack {
  name: string;
  url: string;
  /** Where the song starts on the timeline, in seconds. Below 0 skips its opening. */
  start: number;
  /** Seconds. */
  duration: number;
}

export interface EditorDraft {
  title: string;
  clips: TimelineClip[];
  textLayers: TextLayer[];
  adjustments: Adjustments;
  aspectRatio: AspectRatio;
  /** Where playback ends: the end of the last clip, text or the song. */
  duration: number;
  audio?: AudioClip[];
  /** Only in drafts saved before the audio lane held several sounds. */
  music?: MusicTrack;
}

/** A Rotor video opened in the editor, such as a style preview. */
export interface EditorSource {
  /** Identifies the video, so each one keeps its own saved draft. */
  key: string;
  title: string;
  videoUrl: string;
  /** Shown on the timeline; the track's cover art. */
  image: string;
  aspectRatio: AspectRatio;
  /** Seconds. */
  duration: number;
  /** The track's own audio file, played on the music lane. */
  music?: { name: string; url: string; duration: number };
}
