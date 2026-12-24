import { loadUpload, saveUpload } from "./uploadStore";
import type { AudioClip, MediaClip } from "./editor.types";

/** How long a picture lasts when it is added to the timeline, in seconds. */
export const PICTURE_SECONDS = 5;

function waitFor(target: EventTarget, event: string) {
  return new Promise<void>((resolve, reject) => {
    target.addEventListener(event, () => resolve(), { once: true });
    target.addEventListener("error", () => reject(new Error("unreadable")), { once: true });
  });
}

/** A small JPEG of a picture or video frame, kept with the draft as the clip's thumbnail. */
function thumbnail(source: CanvasImageSource, width: number, height: number) {
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 320 / Math.max(width, height, 1));
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  canvas.getContext("2d")?.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.7);
}

/** Read an uploaded video, picture or audio file, keep it in the browser, and describe it as a clip. */
export async function importFile(file: File): Promise<MediaClip> {
  const id = crypto.randomUUID();
  const url = URL.createObjectURL(file);

  try {
    if (file.type.startsWith("video/")) {
      const video = document.createElement("video");
      video.preload = "auto";
      video.muted = true;
      video.src = url;
      await waitFor(video, "loadeddata");
      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) throw new Error("unreadable");
      video.currentTime = Math.min(0.5, duration / 2);
      await waitFor(video, "seeked");
      const image = thumbnail(video, video.videoWidth, video.videoHeight);
      await saveUpload(id, file);
      return { id, uploadId: id, kind: "video", name: file.name, image, duration, videoUrl: url };
    }

    if (file.type.startsWith("audio/")) {
      const audio = document.createElement("audio");
      audio.preload = "metadata";
      audio.src = url;
      await waitFor(audio, "loadedmetadata");
      const duration = audio.duration;
      if (!Number.isFinite(duration) || duration <= 0) throw new Error("unreadable");
      await saveUpload(id, file);
      return { id, uploadId: id, kind: "audio", name: file.name, image: "", duration, audioUrl: url };
    }

    if (file.type.startsWith("image/")) {
      const picture = new Image();
      picture.src = url;
      await waitFor(picture, "load");
      await saveUpload(id, file);
      return { id, uploadId: id, kind: "image", name: file.name, image: url, duration: PICTURE_SECONDS };
    }
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }

  URL.revokeObjectURL(url);
  throw new Error("unsupported");
}

/**
 * Give a saved clip a working link to its file again: links made for uploads
 * last only until the page is closed. A file that is gone keeps its thumbnail.
 */
async function uploadUrl(uploadId: string, urls: Map<string, string>) {
  let url = urls.get(uploadId);
  if (!url) {
    const blob = await loadUpload(uploadId).catch(() => undefined);
    if (!blob) return undefined;
    url = URL.createObjectURL(blob);
    urls.set(uploadId, url);
  }
  return url;
}

export async function reconnect<T extends MediaClip>(clip: T, urls: Map<string, string>): Promise<T> {
  if (!clip.uploadId) return clip;
  const url = await uploadUrl(clip.uploadId, urls);
  if (clip.kind === "audio") return { ...clip, audioUrl: url };
  if (!url) return { ...clip, videoUrl: undefined };
  return clip.kind === "image" ? { ...clip, image: url } : { ...clip, videoUrl: url };
}

/** The same for a sound on the audio lane. A file that is gone plays silence. */
export async function reconnectAudio(clip: AudioClip, urls: Map<string, string>): Promise<AudioClip> {
  if (!clip.uploadId) return clip;
  return { ...clip, url: (await uploadUrl(clip.uploadId, urls)) ?? "" };
}
