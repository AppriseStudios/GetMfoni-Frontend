/**
 * Length of an audio file in seconds, or 0 when the browser can't read it.
 * Not every supported format plays in every browser (AIFF, for example).
 */
export function readAudioDuration(url: string): Promise<number> {
  return new Promise((resolve) => {
    const audio = new Audio();

    const finish = (duration: number) => {
      clearTimeout(timeout);
      audio.onloadedmetadata = null;
      audio.onerror = null;
      audio.removeAttribute("src");
      resolve(Number.isFinite(duration) ? duration : 0);
    };
    const timeout = setTimeout(() => finish(0), 15_000);

    audio.preload = "metadata";
    audio.onloadedmetadata = () => finish(audio.duration);
    audio.onerror = () => finish(0);
    audio.src = url;
  });
}

export const AUDIO_FORMATS = ["mp3", "wav", "m4a", "aac", "ogg", "flac", "aiff", "aif"];
export const AUDIO_ACCEPT = AUDIO_FORMATS.map((format) => `.${format}`).join(",");
export const MAX_AUDIO_MB = 150;
export const MAX_AUDIO_SECONDS = 10 * 60;

export const ARTWORK_FORMATS = ["jpg", "jpeg", "png", "gif"];
export const ARTWORK_ACCEPT = ARTWORK_FORMATS.map((format) => `.${format}`).join(",");
export const MAX_ARTWORK_MB = 20;

const extension = (file: File) => file.name.split(".").pop()?.toLowerCase() ?? "";

/** A message to show the user, or null when the file is fine. */
export function checkAudioFile(file: File): string | null {
  if (!AUDIO_FORMATS.includes(extension(file))) {
    return "Unsupported file format. Please select MP3, WAV, M4A, AAC, OGG, FLAC or AIFF.";
  }
  if (file.size === 0) return "The selected audio file is empty.";
  if (file.size > MAX_AUDIO_MB * 1024 ** 2) {
    return `Audio file size must not exceed ${MAX_AUDIO_MB} MB.`;
  }
  return null;
}

export function checkArtworkFile(file: File): string | null {
  if (!ARTWORK_FORMATS.includes(extension(file))) {
    return "Unsupported cover format. Please select a JPG, PNG or GIF image.";
  }
  if (file.size === 0) return "The selected cover image is empty.";
  if (file.size > MAX_ARTWORK_MB * 1024 ** 2) {
    return `Cover image size must not exceed ${MAX_ARTWORK_MB} MB.`;
  }
  return null;
}

/** "my_song-final.mp3" to "my song-final". */
export function titleFromFile(file: File) {
  return file.name.replace(/\.[^.]+$/, "").replace(/_+/g, " ").trim();
}
