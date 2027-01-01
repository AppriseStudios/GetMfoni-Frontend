"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import MusicVideoHeader from "@/components/dashboard/create-video/music-video/MusicVideoHeader";
import MusicVideoPreview from "@/components/dashboard/create-video/music-video/MusicVideoPreview";
import AudioUpload from "@/components/dashboard/create-video/music-video/AudioUpload";
import AudioRequirements from "@/components/dashboard/create-video/music-video/AudioRequirements";
import AudioSourceOptions from "@/components/dashboard/create-video/music-video/AudioSourceOptions";
import MusicVideoTips from "@/components/dashboard/create-video/music-video/MusicVideoTips";
import MusicVideoFooter from "@/components/dashboard/create-video/music-video/MusicVideoFooter";
import TrackLibraryModal from "@/components/dashboard/create-video/music-video/TrackLibraryModal";
import TrackDetailsFields, {
  type TrackDetails,
} from "@/components/dashboard/track/TrackDetailsFields";
import { ErrorBox } from "@/components/ui/Feedback";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage, mediaUrl } from "@/lib/api";
import {
  AUDIO_ACCEPT,
  MAX_AUDIO_SECONDS,
  checkAudioFile,
  readAudioDuration,
  titleFromFile,
} from "@/lib/audio";
import { closeRotor, openRotor, toVideoType, videoTypes } from "@/lib/rotor";
import { useSession } from "@/lib/session";
import type { Track } from "@/types";
import type { AudioTrack } from "./music-video.types";

interface SelectedFile {
  file: File;
  url: string;
  duration: number;
}

function fromLibrary(track: Track): AudioTrack {
  return {
    name: track.name,
    size: track.audio_size,
    duration: 0,
    url: mediaUrl(track.audio_url),
  };
}

/** Collects the song and cover art, then hands over to Rotor's creator. */
export default function MusicVideoPage({ type, audioId }: { type?: string; audioId?: string }) {
  const videoType = toVideoType(type);
  const router = useRouter();
  const session = useSession();
  const styles = useApi("styles", api.styles);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);

  // A new file to upload, or a track that is already in the library.
  const [selected, setSelected] = useState<SelectedFile | null>(null);
  const [picked, setPicked] = useState<Track | null>(null);
  const [useLinkedTrack, setUseLinkedTrack] = useState(Boolean(audioId));
  const linked = useApi(audioId ? `track:${audioId}` : null, () => api.track(audioId!));
  const libraryTrack = picked ?? (useLinkedTrack ? linked.data : null) ?? null;

  const [details, setDetails] = useState<TrackDetails>({
    name: "",
    artistName: "",
    artwork: null,
  });
  const [checking, setChecking] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [showLibrary, setShowLibrary] = useState(false);
  const [opening, setOpening] = useState(false);

  const uploading = progress !== null;
  const busy = checking || uploading || opening;

  useEffect(
    () => () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      closeRotor();
    },
    [],
  );

  const clearFile = () => {
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    objectUrlRef.current = null;
    setSelected(null);
  };

  const handleFileSelect = async (file: File) => {
    if (busy) return;

    const problem = checkAudioFile(file);
    if (problem) {
      setError(problem);
      return;
    }

    setError("");
    setChecking(true);
    const url = URL.createObjectURL(file);
    const duration = await readAudioDuration(url);
    setChecking(false);

    if (duration > MAX_AUDIO_SECONDS) {
      URL.revokeObjectURL(url);
      setError("Audio duration must not exceed 10 minutes.");
      return;
    }

    clearFile();
    objectUrlRef.current = url;
    setSelected({ file, url, duration });
    setPicked(null);
    setUseLinkedTrack(false);
    setDetails((previous) => ({
      ...previous,
      name: titleFromFile(file),
      artistName: previous.artistName || session?.user.name || "",
    }));
  };

  const handleRemoveTrack = () => {
    clearFile();
    setPicked(null);
    setUseLinkedTrack(false);
    setError("");
  };

  /** Returns a track saved on the server, uploading the file first if needed. */
  const saveTrack = async (): Promise<Track | null> => {
    if (libraryTrack) return libraryTrack;
    if (!selected) {
      setError("Please select an audio track before continuing.");
      return null;
    }
    if (!details.name.trim()) {
      setError("Please enter the song title.");
      return null;
    }
    if (!details.artwork) {
      setError("Please add cover art. It is used in every video.");
      return null;
    }

    setError("");
    setProgress(0);
    try {
      const track = await api.uploadTrack(
        {
          name: details.name.trim(),
          artistName: details.artistName.trim(),
          audio: selected.file,
          artwork: details.artwork,
        },
        setProgress,
      );
      // From here on it is a library track, so continuing again does not upload it twice.
      clearFile();
      setPicked(track);
      setProgress(null);
      return track;
    } catch (err) {
      setError(errorMessage(err));
      setProgress(null);
      return null;
    }
  };

  const handleSaveDraft = async () => {
    if (await saveTrack()) router.push("/dashboard/projects");
  };

  const handleContinue = async () => {
    const track = await saveTrack();
    if (!track) return;
    setError("");
    setOpening(true);
    try {
      await openRotor({
        tracks: [track],
        create: { trackId: track.id, type: videoType },
        onError: setError,
      });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setOpening(false);
    }
  };

  const openFileBrowser = () => {
    if (!busy) fileInputRef.current?.click();
  };

  const audio: AudioTrack | null = selected
    ? {
        name: selected.file.name,
        size: selected.file.size,
        duration: selected.duration,
        url: selected.url,
      }
    : libraryTrack
      ? fromLibrary(libraryTrack)
      : null;

  return (
    <main className="flex min-h-[calc(100dvh-71px)] w-full min-w-0 flex-col gap-6 bg-[#12121f] px-4 py-6 text-white sm:px-6 xl:px-8">
      <input
        ref={fileInputRef}
        type="file"
        accept={AUDIO_ACCEPT}
        aria-label="Audio file"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void handleFileSelect(file);
          event.target.value = "";
        }}
      />

      <MusicVideoHeader name={videoTypes[videoType].name} currentStep={1} />

      <div className="flex w-full min-w-0 flex-1 flex-col gap-5 xl:flex-row xl:items-stretch">
        <MusicVideoPreview videoUrl={styles.data?.[0]?.preview ?? undefined} />

        <section className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex flex-col items-start gap-1">
            <span className="rounded-full bg-[linear-gradient(90deg,#7c3aed,#a855f7)] px-3 py-1 text-xs font-semibold leading-4 text-white">
              STEP 1 OF 2
            </span>
            <h2 className="pt-2 text-[24px] font-bold leading-8 text-white">Add Audio</h2>
            <p className="text-sm leading-5 text-[#a7a5b2]">
              Upload your track or choose from your music library to get started.
            </p>
          </div>

          <AudioUpload
            track={audio}
            loading={checking || (useLinkedTrack && linked.loading)}
            disabled={uploading}
            onFileSelect={handleFileSelect}
            onBrowse={openFileBrowser}
            onRemove={handleRemoveTrack}
          />

          {selected && (
            <TrackDetailsFields
              details={details}
              disabled={uploading}
              onChange={(value) => {
                setDetails(value);
                setError("");
              }}
              onError={setError}
            />
          )}

          {error && <ErrorBox error={error} />}
          {useLinkedTrack && linked.error !== undefined && (
            <ErrorBox error={linked.error} onRetry={linked.reload} />
          )}

          {progress !== null && (
            <div role="status" className="flex flex-col gap-2 text-sm text-[#a7a5b2]">
              {progress < 100 ? `Uploading your track... ${progress}%` : "Saving your track..."}
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#2a2a45]">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,#a855f7,#ec4899)] transition-[width]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <AudioRequirements />

          <AudioSourceOptions
            onUpload={openFileBrowser}
            onLibrary={() => setShowLibrary(true)}
            disabled={busy}
          />
        </section>

        <MusicVideoTips />
      </div>

      <MusicVideoFooter
        canContinue={Boolean(audio)}
        loading={busy}
        onSaveDraft={handleSaveDraft}
        onContinue={handleContinue}
      />

      {showLibrary && (
        <TrackLibraryModal
          onClose={() => setShowLibrary(false)}
          onSelect={(track) => {
            clearFile();
            setPicked(track);
            setError("");
            setShowLibrary(false);
          }}
          onUpload={() => {
            setShowLibrary(false);
            openFileBrowser();
          }}
        />
      )}
    </main>
  );
}
