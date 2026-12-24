/**
 * The editor's renderer. The preview and the export both draw every frame with
 * drawFrame, so the downloaded video looks exactly like the preview.
 */

import type {
  Adjustments,
  AspectRatio,
  AudioClip,
  EditorDraft,
  EffectName,
  FilterName,
  TimelineClip,
  TransitionName,
} from "./editor.types";

// ---- choices offered in the editor ------------------------------------------

export const FILTERS: { name: FilterName; label: string; css: string }[] = [
  { name: "none", label: "Original", css: "" },
  { name: "bw", label: "Black & white", css: "grayscale(1)" },
  { name: "sepia", label: "Sepia", css: "sepia(0.8)" },
  { name: "vintage", label: "Vintage", css: "sepia(0.35) contrast(1.1) saturate(0.8) brightness(1.05)" },
  { name: "warm", label: "Warm", css: "sepia(0.25) saturate(1.3) hue-rotate(-10deg)" },
  { name: "cool", label: "Cool", css: "saturate(1.1) hue-rotate(15deg) brightness(1.02)" },
  { name: "dramatic", label: "Dramatic", css: "contrast(1.4) saturate(1.2) brightness(0.9)" },
  { name: "faded", label: "Faded", css: "contrast(0.8) brightness(1.1) saturate(0.7)" },
  { name: "vivid", label: "Vivid", css: "saturate(1.6) contrast(1.1)" },
];

export const EFFECTS: { name: EffectName; label: string; description: string }[] = [
  { name: "none", label: "None", description: "The clip as it is" },
  { name: "zoom-in", label: "Zoom in", description: "Slowly moves closer" },
  { name: "zoom-out", label: "Zoom out", description: "Slowly pulls back" },
  { name: "pan", label: "Pan", description: "Drifts from right to left" },
  { name: "shake", label: "Shake", description: "Camera shake" },
  { name: "pulse", label: "Pulse", description: "Bumps twice a second" },
  { name: "blur", label: "Blur", description: "Soft focus" },
];

export const TRANSITIONS: { name: TransitionName; label: string }[] = [
  { name: "none", label: "Cut" },
  { name: "fade", label: "Crossfade" },
  { name: "fade-black", label: "Fade through black" },
  { name: "slide-left", label: "Slide left" },
  { name: "slide-up", label: "Slide up" },
  { name: "zoom", label: "Zoom" },
  { name: "wipe", label: "Wipe" },
];

export const DEFAULT_TRANSITION_SECONDS = 0.8;

/** Pixel size of the picture: the long side is 960 in the preview. */
export function frameSize(ratio: AspectRatio, longSide: number) {
  const [w, h] = ratio.split(":").map(Number);
  return w >= h
    ? { width: longSide, height: even((longSide * h) / w) }
    : { width: even((longSide * w) / h), height: longSide };
}

/** Video encoders want even sizes. */
function even(value: number) {
  return Math.round(value / 2) * 2;
}

// ---- what is on screen at a time ---------------------------------------------

const isVideo = (clip: TimelineClip) => Boolean(clip.videoUrl) || clip.kind === "video";

/** The time in the clip's file at timeline time `t`. */
export function sourceTimeAt(clip: TimelineClip, t: number) {
  const time = (clip.sourceOffset ?? 0) + (t - clip.start) * (clip.speed ?? 1);
  return Math.max(0, Math.min(Math.max(0, clip.duration - 0.05), time));
}

function covers(clip: TimelineClip, t: number) {
  return t >= clip.start && t < clip.start + clip.length;
}

function transitionOf(clip: TimelineClip) {
  const transition = clip.transition;
  if (!transition || transition.type === "none") return null;
  return { type: transition.type, duration: Math.min(transition.duration, clip.length) };
}

interface Layer {
  clip: TimelineClip;
  /** 0 to 1. */
  opacity: number;
  dx: number;
  dy: number;
  scale: number;
  /** Show only the part left of this fraction of the width (a wipe). */
  revealX?: number;
}

interface Scene {
  layers: Layer[];
  /** Black drawn over everything, 0 to 1 (fade through black). */
  black: number;
}

/** The topmost clip at `t`: where clips overlap, the one added last. */
function topClip(clips: TimelineClip[], t: number, except?: TimelineClip) {
  return clips.findLast((clip) => clip !== except && covers(clip, t));
}

/**
 * The clips to draw at `t`, bottom to top. During a transition the clip
 * before keeps playing underneath while the new one comes in.
 */
export function sceneAt(draft: EditorDraft, t: number, width: number, height: number): Scene {
  const current = topClip(draft.clips, t);
  if (!current) return { layers: [], black: 0 };

  const transition = transitionOf(current);
  const progress = transition ? (t - current.start) / transition.duration : 1;
  if (!transition || progress >= 1) return { layers: [plain(current)], black: 0 };

  const p = Math.max(0, Math.min(1, progress));
  const previous = topClip(draft.clips, current.start - 0.01, current);
  const before = previous ? [plain(previous)] : [];

  switch (transition.type) {
    case "fade":
      return { layers: [...before, { ...plain(current), opacity: p }], black: 0 };
    case "fade-black":
      return p < 0.5
        ? { layers: before, black: previous ? p * 2 : 1 }
        : { layers: [plain(current)], black: (1 - p) * 2 };
    case "slide-left":
      return {
        layers: [
          ...before.map((layer) => ({ ...layer, dx: -p * width })),
          { ...plain(current), dx: (1 - p) * width },
        ],
        black: 0,
      };
    case "slide-up":
      return { layers: [...before, { ...plain(current), dy: (1 - p) * height }], black: 0 };
    case "zoom":
      return { layers: [...before, { ...plain(current), opacity: p, scale: 1.3 - 0.3 * p }], black: 0 };
    case "wipe":
      return { layers: [...before, { ...plain(current), revealX: p }], black: 0 };
    default:
      return { layers: [plain(current)], black: 0 };
  }
}

function plain(clip: TimelineClip): Layer {
  return { clip, opacity: 1, dx: 0, dy: 0, scale: 1 };
}

/** The clips whose pictures are needed at `t`: on screen, or under a transition. */
export function clipsNeededAt(draft: EditorDraft, t: number) {
  return new Set(sceneAt(draft, t, 1, 1).layers.map((layer) => layer.clip));
}

/** An effect's movement at `u` seconds into a clip of `length` seconds. */
function effectMotion(effect: EffectName | undefined, u: number, length: number, width: number, height: number) {
  const k = length > 0 ? Math.max(0, Math.min(1, u / length)) : 0;
  switch (effect) {
    case "zoom-in":
      return { scale: 1 + 0.15 * k, dx: 0, dy: 0, blur: 0 };
    case "zoom-out":
      return { scale: 1.15 - 0.15 * k, dx: 0, dy: 0, blur: 0 };
    case "pan":
      return { scale: 1.12, dx: (0.5 - k) * 0.1 * width, dy: 0, blur: 0 };
    case "shake":
      return { scale: 1.05, dx: Math.sin(u * 40) * width * 0.01, dy: Math.cos(u * 33) * height * 0.01, blur: 0 };
    case "pulse":
      return { scale: 1 + 0.05 * Math.max(0, Math.sin(u * Math.PI * 4)), dx: 0, dy: 0, blur: 0 };
    case "blur":
      return { scale: 1.03, dx: 0, dy: 0, blur: Math.max(2, height / 180) };
    default:
      return { scale: 1, dx: 0, dy: 0, blur: 0 };
  }
}

function adjustmentFilter(a: Adjustments) {
  return `brightness(${100 + a.brightness}%) contrast(${100 + a.contrast}%) saturate(${100 + a.saturation}%) hue-rotate(${a.hue}deg)`;
}

// ---- drawing -----------------------------------------------------------------

export type SourceFor = (clip: TimelineClip) => CanvasImageSource | null;

function sourceSize(source: CanvasImageSource) {
  if (source instanceof HTMLVideoElement) return { w: source.videoWidth, h: source.videoHeight };
  if (source instanceof HTMLImageElement) return { w: source.naturalWidth, h: source.naturalHeight };
  return { w: 0, h: 0 };
}

/** Whether a picture can be drawn now; a video that is still seeking cannot. */
export function isReady(source: CanvasImageSource | null) {
  if (!source) return false;
  if (source instanceof HTMLVideoElement) return source.readyState >= 2 && source.videoWidth > 0;
  if (source instanceof HTMLImageElement) return source.complete && source.naturalWidth > 0;
  return true;
}

/**
 * Draw the frame at timeline time `t`. Returns false, drawing nothing, when a
 * picture it needs is not ready yet, so the last frame stays on screen.
 */
export function drawFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  draft: EditorDraft,
  t: number,
  sourceFor: SourceFor,
): boolean {
  const scene = sceneAt(draft, t, width, height);
  // A missing or broken file draws as black; one still loading holds the last frame.
  const sources = scene.layers.map((layer) => {
    const source = sourceFor(layer.clip);
    return source instanceof HTMLMediaElement && source.error ? null : source;
  });
  if (sources.some((source) => source && !isReady(source))) return false;

  ctx.save();
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, width, height);

  const adjustments = adjustmentFilter(draft.adjustments);

  scene.layers.forEach((layer, i) => {
    const source = sources[i];
    if (!source) return;
    const clip = layer.clip;
    const motion = effectMotion(clip.effect, t - clip.start, clip.length, width, height);
    const filter = FILTERS.find((item) => item.name === clip.filter)?.css ?? "";

    ctx.save();
    ctx.globalAlpha = layer.opacity;
    if (layer.revealX !== undefined) {
      ctx.beginPath();
      ctx.rect(0, 0, width * layer.revealX, height);
      ctx.clip();
    }
    ctx.filter = [filter, adjustments, motion.blur ? `blur(${motion.blur}px)` : ""].filter(Boolean).join(" ") || "none";
    ctx.translate(width / 2 + layer.dx + motion.dx, height / 2 + layer.dy + motion.dy);
    ctx.scale(layer.scale * motion.scale, layer.scale * motion.scale);

    // Fill the frame, cropping the picture's overflow (like object-fit: cover).
    const { w, h } = sourceSize(source);
    const cover = Math.max(width / w, height / h);
    ctx.drawImage(source, (-w * cover) / 2, (-h * cover) / 2, w * cover, h * cover);
    ctx.restore();
  });

  if (scene.black > 0) {
    ctx.fillStyle = `rgba(0,0,0,${Math.min(1, scene.black)})`;
    ctx.fillRect(0, 0, width, height);
  }

  drawVignette(ctx, width, height, draft.adjustments.vignette);
  drawTexts(ctx, width, height, draft, t);
  ctx.restore();
  return true;
}

function drawVignette(ctx: CanvasRenderingContext2D, width: number, height: number, amount: number) {
  if (amount <= 0) return;
  const radius = Math.hypot(width, height) / 2;
  const gradient = ctx.createRadialGradient(width / 2, height / 2, radius * 0.45, width / 2, height / 2, radius);
  gradient.addColorStop(0, "rgba(0,0,0,0)");
  gradient.addColorStop(1, `rgba(0,0,0,${Math.min(1, amount / 100)})`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}

/** Text layers at `t`, stacked above the bottom edge on a purple label. */
function drawTexts(ctx: CanvasRenderingContext2D, width: number, height: number, draft: EditorDraft, t: number) {
  const texts = draft.textLayers.filter((layer) => t >= layer.start && t < layer.start + layer.duration);
  if (!texts.length) return;

  const size = Math.round(Math.min(width, height) * 0.05);
  const padX = size * 0.7;
  const padY = size * 0.35;
  const gap = size * 0.4;
  ctx.font = `600 ${size}px system-ui, -apple-system, "Segoe UI", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  let y = height - height * 0.1;
  for (const layer of [...texts].reverse()) {
    const text = fit(ctx, layer.text, width * 0.9 - padX * 2);
    const boxW = ctx.measureText(text).width + padX * 2;
    const boxH = size + padY * 2;
    const x = width / 2;
    y -= boxH;

    ctx.fillStyle = "rgba(168,85,247,0.7)";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x - boxW / 2, y, boxW, boxH, size * 0.3);
    else ctx.rect(x - boxW / 2, y, boxW, boxH);
    ctx.fill();

    ctx.fillStyle = "#fff";
    ctx.fillText(text, x, y + boxH / 2);
    y -= gap;
  }
}

/** Shorten text with an ellipsis until it fits. */
function fit(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let cut = text;
  while (cut.length > 1 && ctx.measureText(`${cut}…`).width > maxWidth) cut = cut.slice(0, -1);
  return `${cut}…`;
}

// ---- keeping videos and sounds in step ----------------------------------------

const PREROLL_SECONDS = 1.5;

/**
 * One <video>, <img> or <audio> per item on the timeline, kept at the right
 * time while the playhead moves. The preview and the export each have their own.
 */
export class MediaPool {
  private videos = new Map<string, HTMLVideoElement>();
  private images = new Map<string, HTMLImageElement>();
  private sounds = new Map<string, HTMLAudioElement>();

  constructor(private readonly options: { crossOrigin: boolean }) {}

  /** The picture of a clip, created on first use. */
  source = (clip: TimelineClip): CanvasImageSource | null => {
    if (isVideo(clip)) return clip.videoUrl ? this.video(clip) : null;
    if (!clip.image) return null;
    let image = this.images.get(clip.image);
    if (!image) {
      image = new Image();
      if (this.options.crossOrigin && !clip.image.startsWith("blob:") && !clip.image.startsWith("data:")) {
        image.crossOrigin = "anonymous";
      }
      image.src = clip.image;
      this.images.set(clip.image, image);
    }
    return image;
  };

  video(clip: TimelineClip) {
    let video = this.videos.get(clip.timelineId);
    if (!video || video.dataset.src !== clip.videoUrl) {
      video?.removeAttribute("src");
      video = document.createElement("video");
      if (this.options.crossOrigin) video.crossOrigin = "anonymous";
      video.playsInline = true;
      video.preload = "auto";
      video.dataset.src = clip.videoUrl;
      video.src = clip.videoUrl ?? "";
      this.videos.set(clip.timelineId, video);
    }
    return video;
  }

  sound(audio: AudioClip) {
    let element = this.sounds.get(audio.id);
    if (!element || element.dataset.src !== audio.url) {
      element?.removeAttribute("src");
      element = document.createElement("audio");
      if (this.options.crossOrigin && !audio.url.startsWith("blob:")) element.crossOrigin = "anonymous";
      element.preload = "auto";
      element.dataset.src = audio.url;
      element.src = audio.url;
      this.sounds.set(audio.id, element);
    }
    return element;
  }

  allVideos() {
    return [...this.videos.values()];
  }

  /**
   * Put every video and sound at the right place for timeline time `t`.
   * `volume` (0 to 100) is the editor's listening volume. The export passes null:
   * it sets each sound's level in its own mix.
   */
  sync(draft: EditorDraft, t: number, playing: boolean, volume: number | null) {
    const audio = draft.audio ?? [];
    const needed = clipsNeededAt(draft, t);
    const muteVideos = audio.length > 0;

    for (const clip of draft.clips) {
      if (!isVideo(clip) || !clip.videoUrl) continue;
      const video = this.video(clip);
      video.muted = muteVideos;
      if (volume !== null) video.volume = Math.min(1, volume / 100);
      video.playbackRate = clip.speed ?? 1;
      const active = needed.has(clip);
      const upcoming = !active && t >= clip.start - PREROLL_SECONDS && t < clip.start;
      keepInStep(video, active ? sourceTimeAt(clip, t) : clip.sourceOffset ?? 0, playing && active, active || upcoming);
    }

    for (const item of audio) {
      if (!item.url) continue;
      const element = this.sound(item);
      if (volume !== null) element.volume = Math.min(1, Math.max(0, (volume / 100) * (item.volume / 100)));
      const active = t >= item.start && t < item.start + item.length;
      const upcoming = !active && t >= item.start - PREROLL_SECONDS && t < item.start;
      keepInStep(element, item.sourceOffset + (active ? t - item.start : 0), playing && active, active || upcoming);
    }

    this.forget(draft);
  }

  /** Stop and drop elements for items no longer on the timeline. */
  private forget(draft: EditorDraft) {
    const clipIds = new Set(draft.clips.map((clip) => clip.timelineId));
    for (const [id, video] of this.videos) {
      if (!clipIds.has(id)) {
        video.pause();
        video.removeAttribute("src");
        this.videos.delete(id);
      }
    }
    const soundIds = new Set((draft.audio ?? []).map((item) => item.id));
    for (const [id, element] of this.sounds) {
      if (!soundIds.has(id)) {
        element.pause();
        element.removeAttribute("src");
        this.sounds.delete(id);
      }
    }
  }

  pauseAll() {
    for (const element of [...this.videos.values(), ...this.sounds.values()]) element.pause();
  }

  /** Wait until every video, sound and picture on the timeline can play. */
  async whenLoaded(draft: EditorDraft, timeoutMs: number) {
    const waits: Promise<void>[] = [];
    for (const clip of draft.clips) {
      const source = this.source(clip);
      if (source instanceof HTMLVideoElement) waits.push(loaded(source, "loadeddata", clip.name, timeoutMs));
      else if (source instanceof HTMLImageElement && !source.complete) waits.push(loaded(source, "load", clip.name, timeoutMs));
    }
    for (const item of draft.audio ?? []) {
      if (item.url) waits.push(loaded(this.sound(item), "canplay", item.name, timeoutMs));
    }
    await Promise.all(waits);
  }

  soundElements() {
    return [...this.sounds.entries()];
  }

  dispose() {
    for (const element of [...this.videos.values(), ...this.sounds.values()]) {
      element.pause();
      element.removeAttribute("src");
      element.load();
    }
    this.videos.clear();
    this.sounds.clear();
    this.images.clear();
  }
}

function loaded(element: HTMLMediaElement | HTMLImageElement, event: string, name: string, timeoutMs: number) {
  if (element instanceof HTMLMediaElement && element.readyState >= 2) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`"${name}" took too long to load.`)), timeoutMs);
    element.addEventListener(event, () => (clearTimeout(timer), resolve()), { once: true });
    element.addEventListener("error", () => (clearTimeout(timer), reject(new Error(`"${name}" could not be loaded.`))), {
      once: true,
    });
  });
}

/**
 * Move a media element to `time` and play or pause it. While playing, small
 * differences are left alone: seeking a playing video makes it stutter.
 */
function keepInStep(element: HTMLMediaElement, time: number, play: boolean, prepare: boolean) {
  if (!prepare) {
    if (!element.paused) element.pause();
    return;
  }
  const drift = Math.abs(element.currentTime - time);
  if (play) {
    if (drift > 0.3) element.currentTime = time;
    if (element.paused) void element.play().catch(() => undefined);
  } else {
    if (!element.paused) element.pause();
    if (drift > 0.04 && !element.seeking) element.currentTime = time;
  }
}
