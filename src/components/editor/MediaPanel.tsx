
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Check,
  Plus,
  UploadCloud,
} from "lucide-react";

import { mediaClips } from "./editor.data";

import type {
  MediaClip,
  MediaTab,
  EditorTool,
  AspectRatio,
} from "./editor.types";

interface MediaPanelProps {
  activeTool: EditorTool;
  selectedMedia: string;
  onSelectMedia: (clip: MediaClip) => void;
  onAddClip: (clip: MediaClip) => void;
  onAddText: (text: string) => void;
  onRatioChange: (ratio: AspectRatio) => void;
}

const tabs: MediaTab[] = [
  "Library",
  "Uploads",
  "My Clips",
];

export default function MediaPanel({
  activeTool,
  selectedMedia,
  onSelectMedia,
  onAddClip,
  onAddText,
  onRatioChange,
}: MediaPanelProps) {
  const [tab, setTab] = useState<MediaTab>("Library");
  const [search, setSearch] = useState("");
  const [text, setText] = useState("");
  const [collection, setCollection] = useState("all");
  const [mood, setMood] = useState("all");

  const [myClips, setMyClips] = useState<MediaClip[]>([]);

  const filteredClips = useMemo(() => {
    const source =
      tab === "Library"
        ? mediaClips
        : tab === "My Clips"
          ? myClips
          : [];

    return source.filter((clip) => {
      const matchesSearch = clip.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCollection =
        collection === "all" ||
        (collection === "cinematic" &&
          ["clip-1", "clip-2", "clip-6"].includes(clip.id)) ||
        (collection === "abstract" &&
          ["clip-3", "clip-4", "clip-5"].includes(clip.id));

      const matchesMood =
        mood === "all" ||
        (mood === "dark" &&
          ["clip-1", "clip-3", "clip-5"].includes(clip.id)) ||
        (mood === "energetic" &&
          ["clip-2", "clip-4", "clip-6"].includes(clip.id));

      return matchesSearch && matchesCollection && matchesMood;
    });
  }, [tab, search, collection, mood, myClips]);

  return (
    <aside
      className="
        w-full shrink-0 overflow-y-auto
        border-[#2a2a45] bg-[#19192d]
        lg:w-[258px] lg:border-r
      "
    >
      {activeTool === "Media" ? (
        <>
          <div
            className="
              flex gap-4 border-b
              border-[#2a2a45] px-4 pt-4
            "
          >
            {tabs.map((item) => (
              <button
                key={item}
                onClick={() => setTab(item)}
                className={`
                  whitespace-nowrap border-b-2
                  pb-3 text-sm font-medium
                  ${
                    tab === item
                      ? "border-[#a855f7] text-white"
                      : "border-transparent text-[#a7a5b2]"
                  }
                `}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 p-3">
            <div
              className="
                flex h-[34px] items-center gap-2
                rounded-[14px] border
                border-[#2a2a45] bg-[#242438]
                px-3 text-[#a7a5b2]
              "
            >
              <Search size={14} />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search clips..."
                className="
                  min-w-0 flex-1 bg-transparent
                  text-xs outline-none
                  placeholder:text-[#a7a5b2]
                "
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={collection}
                onChange={(e) => setCollection(e.target.value)}
                className="
                  h-[34px] min-w-0 rounded-[14px]
                  border border-[#2a2a45]
                  bg-[#242438] px-2
                  text-[10px] text-[#a7a5b2]
                  outline-none
                "
              >
                <option value="all">All Collections</option>
                <option value="cinematic">Cinematic</option>
                <option value="abstract">Abstract</option>
              </select>

              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="
                  h-[34px] min-w-0 rounded-[14px]
                  border border-[#2a2a45]
                  bg-[#242438] px-2
                  text-[10px] text-[#a7a5b2]
                  outline-none
                "
              >
                <option value="all">All Moods</option>
                <option value="dark">Dark</option>
                <option value="energetic">Energetic</option>
              </select>
            </div>

            {tab === "Uploads" ? (
              <div
                className="
                  flex flex-col items-center gap-3
                  rounded-xl border border-dashed
                  border-[#2a2a45] p-6 text-center
                "
              >
                <UploadCloud
                  size={26}
                  className="text-[#a855f7]"
                />

                <p className="text-xs text-[#a7a5b2]">
                  Connect your upload API to import videos.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {filteredClips.map((clip) => {
                  const selected =
                    selectedMedia === clip.id;

                  return (
                    <div
                      key={clip.id}
                      className={`
                        group relative aspect-video
                        overflow-hidden rounded-[14px]
                        border-2
                        ${
                          selected
                            ? "border-[#a855f7]"
                            : "border-transparent"
                        }
                      `}
                    >
                      <button
                        onClick={() => onSelectMedia(clip)}
                        aria-label={`Select ${clip.name}`}
                        className="absolute inset-0"
                      >
                        <img
                          src={clip.image}
                          alt={clip.name}
                          className="h-full w-full object-cover"
                        />
                      </button>

                      {selected && (
                        <span
                          className="
                            pointer-events-none absolute
                            right-1.5 top-1.5
                            flex size-5 items-center
                            justify-center rounded-full
                            bg-[#a855f7]
                          "
                        >
                          <Check size={12} />
                        </span>
                      )}

                      <span
                        className="
                          pointer-events-none absolute
                          bottom-1 right-1 rounded-md
                          bg-black/70 px-1.5 py-0.5
                          text-xs font-semibold
                        "
                      >
                        0:{String(clip.duration).padStart(2, "0")}
                      </span>

                      <button
                        aria-label={`Add ${clip.name} to timeline`}
                        onClick={() => {
                          onAddClip(clip);

                          setMyClips((old) =>
                            old.some((item) => item.id === clip.id)
                              ? old
                              : [...old, clip]
                          );
                        }}
                        className="
                          absolute left-1 top-1
                          flex size-5 items-center
                          justify-center rounded-full
                          bg-black/70 opacity-0
                          group-hover:opacity-100
                          focus:opacity-100
                        "
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {tab !== "Uploads" && filteredClips.length === 0 && (
              <p className="py-6 text-center text-xs text-[#a7a5b2]">
                No clips found.
              </p>
            )}
          </div>
        </>
      ) : (
        <div className="space-y-4 p-4">
          <h2 className="text-sm font-semibold">
            {activeTool}
          </h2>

          {activeTool === "Text" ? (
            <>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter your text..."
                className="
                  min-h-24 w-full rounded-xl
                  border border-[#2a2a45]
                  bg-[#12121f] p-3
                  text-sm outline-none
                  focus:border-[#a855f7]
                "
              />

              <button
                disabled={!text.trim()}
                onClick={() => {
                  onAddText(text.trim());
                  setText("");
                }}
                className="
                  w-full rounded-full
                  bg-[#a855f7] py-2
                  text-sm font-semibold
                  disabled:opacity-50
                "
              >
                Add Text
              </button>
            </>
          ) : activeTool === "Resize" ? (
            <div className="grid grid-cols-2 gap-2">
              {(["16:9", "9:16", "1:1", "4:5"] as AspectRatio[])
                .map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => onRatioChange(ratio)}
                    className="
                      rounded-xl border border-[#2a2a45]
                      bg-[#1e1e32] p-4 text-sm
                      hover:border-[#a855f7]
                    "
                  >
                    {ratio}
                  </button>
                ))}
            </div>
          ) : (
            <p className="text-xs leading-5 text-[#a7a5b2]">
              This tool is ready for video processing integration.
            </p>
          )}
        </div>
      )}
    </aside>
  );
}
