
"use client";

import { ICON_PATH } from "./music-video.data";

interface AudioSourceOptionsProps {
  onUpload: () => void;
  onLibrary: () => void;
  disabled?: boolean;
}

export default function AudioSourceOptions({
  onUpload,
  onLibrary,
  disabled = false,
}: AudioSourceOptionsProps) {
  const options = [
    {
      title: "Upload a Track",
      description: "Choose a file from your device",
      icon: "upload-track.svg",
      gradient: "linear-gradient(135deg,#7c3aed,#a855f7)",
      action: onUpload,
    },
    {
      title: "Use from uploaded Tracks",
      description: "Pick a track you uploaded before",
      icon: "uploaded-track.svg",
      gradient: "linear-gradient(135deg,#ec4899,#f43f5e)",
      action: onLibrary,
    },
  ];

  return (
    <div className="flex w-full flex-col gap-4">
      {/* OR Divider */}

      <div className="flex w-full items-center gap-4">
        <span className="h-px flex-1 bg-[#30303d]" />

        <span className="text-xs font-medium text-[#a7a5b2]">
          OR
        </span>

        <span className="h-px flex-1 bg-[#30303d]" />
      </div>

      {/* Source Buttons */}

      <div className="grid w-full grid-cols-1 gap-3 min-[1500px]:grid-cols-2">
        {options.map((option) => (
          <button
            key={option.title}
            type="button"
            disabled={disabled}
            onClick={option.action}
            className="
              flex min-w-0 cursor-pointer
              items-center gap-3
              rounded-[12px] border
              border-[#2a2a45] bg-[#1e1e32]
              px-4 py-[14px] text-left
              transition-all duration-200
              hover:border-[#783bdb]
              hover:bg-[#25253b]
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            <span
              className="
                flex size-9 shrink-0
                items-center justify-center
                rounded-[14px]
              "
              style={{
                backgroundImage: option.gradient,
              }}
            >
              <img
                src={`${ICON_PATH}/${option.icon}`}
                alt=""
              />
            </span>

            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-sm font-semibold leading-5 text-white">
                {option.title}
              </span>

              <span className="text-xs leading-4 text-[#a7a5b2]">
                {option.description}
              </span>
            </span>

            <img
              src={`${ICON_PATH}/arrow-right.svg`}
              alt=""
              className="block shrink-0"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
