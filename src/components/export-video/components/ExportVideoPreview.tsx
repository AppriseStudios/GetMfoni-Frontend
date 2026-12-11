
"use client";

import { useRef, useState } from "react";
import { Pause, VolumeX } from "lucide-react";

import {
  EXPORT_ICON_PATH,
  formatTime,
} from "../export.data";

interface ExportVideoPreviewProps {
  thumbnail: string;
  duration: number;
  videoUrl?: string;
}

export default function ExportVideoPreview({
  thumbnail,
  duration,
  videoUrl,
}: ExportVideoPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] =
    useState(duration);

  const [volume, setVolume] = useState(70);
  const [message, setMessage] = useState("");

  const progress =
    videoDuration > 0
      ? (currentTime / videoDuration) * 100
      : 0;

  const togglePlay = async () => {
    const video = videoRef.current;

    if (!video) {
      setMessage("Video preview is not available yet.");
      return;
    }

    try {
      setMessage("");

      if (video.paused) {
        video.volume = volume / 100;
        await video.play();
      } else {
        video.pause();
      }
    } catch {
      setMessage("Unable to play this video.");
    }
  };

  const handleSeek = (value: number) => {
    setCurrentTime(value);

    if (videoRef.current) {
      videoRef.current.currentTime = value;
    }
  };

  const handleVolume = (value: number) => {
    setVolume(value);

    if (videoRef.current) {
      videoRef.current.volume = value / 100;
    }
  };

  const handleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await containerRef.current?.requestFullscreen();
      }
    } catch {
      setMessage("Fullscreen is unavailable on this device.");
    }
  };

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        className="
          relative aspect-video w-full
          overflow-hidden rounded-2xl
          border border-[#2a2a45] bg-black
        "
      >
        {/* Video or Thumbnail */}

        {videoUrl ? (
          <video
            ref={videoRef}
            src={videoUrl}
            poster={thumbnail}
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onTimeUpdate={(event) =>
              setCurrentTime(event.currentTarget.currentTime)
            }
            onLoadedMetadata={(event) => {
              const value = event.currentTarget.duration;

              if (Number.isFinite(value)) {
                setVideoDuration(value);
              }

              event.currentTarget.volume = volume / 100;
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <img
            src={thumbnail}
            alt="Music video preview"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Center Play Button */}

        {!playing && (
          <button
            type="button"
            aria-label="Play video"
            onClick={togglePlay}
            className="
              absolute left-1/2 top-1/2
              flex size-14 -translate-x-1/2
              -translate-y-1/2 items-center
              justify-center rounded-full
              border-2 border-white/50
              bg-white/15 backdrop-blur-[2px]
              transition-colors hover:bg-white/25
              sm:size-16
            "
          >
            <img
              src={`${EXPORT_ICON_PATH}/preview-play.svg`}
              alt=""
            />
          </button>
        )}

        {/* Playback Controls */}

        <div
          className="
            absolute inset-x-0 bottom-0
            flex flex-col gap-3
            bg-gradient-to-t from-black/85
            to-transparent px-3 py-3
            sm:px-5 sm:py-4
          "
        >
          {/* Progress */}

          <input
            type="range"
            aria-label="Video progress"
            min={0}
            max={videoDuration}
            step={0.1}
            value={currentTime}
            onChange={(event) =>
              handleSeek(Number(event.target.value))
            }
            style={{
              background: `linear-gradient(
                to right,
                #a855f7 ${progress}%,
                #2a2a45 ${progress}%
              )`,
            }}
            className="
              h-[6px] w-full cursor-pointer
              appearance-none rounded-full
              [&::-webkit-slider-thumb]:size-[14px]
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:border-2
              [&::-webkit-slider-thumb]:border-[#101015]
              [&::-webkit-slider-thumb]:bg-white
              [&::-moz-range-thumb]:size-[14px]
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:bg-white
            "
          />

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              aria-label={playing ? "Pause video" : "Play video"}
              onClick={togglePlay}
              className="flex shrink-0 items-center"
            >
              {playing ? (
                <Pause size={20} />
              ) : (
                <img
                  src={`${EXPORT_ICON_PATH}/play.svg`}
                  alt=""
                />
              )}
            </button>

            <button
              type="button"
              aria-label="Skip forward"
              onClick={() =>
                handleSeek(
                  Math.min(videoDuration, currentTime + 5)
                )
              }
            >
              <img
                src={`${EXPORT_ICON_PATH}/skip.svg`}
                alt=""
              />
            </button>

            <span className="whitespace-nowrap text-xs text-[#a7a5b2] sm:text-sm">
              {formatTime(currentTime)} /{" "}
              {formatTime(videoDuration)}
            </span>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                aria-label="Toggle mute"
                onClick={() =>
                  handleVolume(volume > 0 ? 0 : 70)
                }
              >
                {volume === 0 ? (
                  <VolumeX size={16} />
                ) : (
                  <img
                    src={`${EXPORT_ICON_PATH}/volume.svg`}
                    alt=""
                  />
                )}
              </button>

              <input
                type="range"
                aria-label="Volume"
                min={0}
                max={100}
                value={volume}
                onChange={(event) =>
                  handleVolume(Number(event.target.value))
                }
                className="
                  hidden h-[6px] w-20
                  cursor-pointer accent-[#a855f7]
                  sm:block
                "
              />

              <button
                type="button"
                aria-label="Fullscreen"
                onClick={handleFullscreen}
                className="ml-2"
              >
                <img
                  src={`${EXPORT_ICON_PATH}/fullscreen.svg`}
                  alt=""
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {message && (
        <p role="status" className="mt-2 text-xs text-[#a7a5b2]">
          {message}
        </p>
      )}
    </div>
  );
}
