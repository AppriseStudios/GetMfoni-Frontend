
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Check,
  Plus,
  UploadCloud,
  Loader2,
  Trash2,
  Music2,
  Volume2,
} from "lucide-react";

import { formatTime, mediaClips } from "./editor.data";
import { EFFECTS, FILTERS, TRANSITIONS } from "./engine";

import type {
  AudioClip,
  FilterName,
  MediaClip,
  TimelineClip,
  MediaTab,
  TextLayer,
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
  /** Files the user added. Without onUpload, the Uploads tab only explains it is not available. */
  uploads?: MediaClip[];
  uploading?: boolean;
  onUpload?: (files: File[]) => void;
  /** The text layer selected on the timeline, edited in the Text tool. */
  selectedText?: TextLayer;
  onUpdateText?: (id: string, text: string) => void;
  onDeleteText?: (id: string) => void;
  /** The sound selected on the timeline, adjusted in the Audio tool. */
  selectedAudio?: AudioClip;
  onAudioVolume?: (id: string, volume: number) => void;
  onDeleteAudio?: (id: string) => void;
  /** The video clip selected on the timeline, styled by the Filters, Effects and Transitions tools. */
  selectedClip?: TimelineClip;
  onClipStyle?: (changes: Partial<TimelineClip>) => void;
  onFilterAll?: (filter: FilterName) => void;
  defaultTransitionSeconds?: number;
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
  uploads = [],
  uploading = false,
  onUpload,
  selectedText,
  onUpdateText,
  onDeleteText,
  selectedAudio,
  onAudioVolume,
  onDeleteAudio,
  selectedClip,
  onClipStyle,
  onFilterAll,
  defaultTransitionSeconds = 0.8,
}: MediaPanelProps) {
  const fileInput = useRef<HTMLInputElement>(null);
  const audioInput = useRef<HTMLInputElement>(null);
  const audioUploads = uploads.filter((clip) => clip.kind === "audio");
  const [editText, setEditText] = useState(selectedText?.text ?? "");

  // Show the newly selected text layer's words for editing.
  const selectedTextId = selectedText?.id;
  const selectedTextWords = selectedText?.text ?? "";
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEditText(selectedTextWords);
  }, [selectedTextId, selectedTextWords]);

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
          : uploads;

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
  }, [tab, search, collection, mood, myClips, uploads]);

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

            {tab === "Uploads" && (
              <div
                className="
                  flex flex-col items-center gap-3
                  rounded-xl border border-dashed
                  border-[#2a2a45] p-5 text-center
                "
              >
                <UploadCloud
                  size={26}
                  className="text-[#a855f7]"
                />

                {onUpload ? (
                  <>
                    <p className="text-xs leading-5 text-[#a7a5b2]">
                      Add your own videos, pictures and audio. They stay in this browser.
                    </p>
                    <input
                      ref={fileInput}
                      type="file"
                      accept="video/*,image/*,audio/*"
                      multiple
                      hidden
                      onChange={(e) => {
                        const files = Array.from(e.target.files ?? []);
                        e.target.value = "";
                        if (files.length) onUpload(files);
                      }}
                    />
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => fileInput.current?.click()}
                      className="
                        inline-flex items-center gap-2
                        rounded-full bg-[#a855f7]
                        px-4 py-2 text-xs font-semibold
                        disabled:opacity-50
                      "
                    >
                      {uploading && <Loader2 size={14} className="animate-spin" />}
                      {uploading ? "Adding files..." : "Upload files"}
                    </button>
                  </>
                ) : (
                  <p className="text-xs text-[#a7a5b2]">
                    Uploads are available when you edit one of your own videos.
                  </p>
                )}
              </div>
            )}

            {(tab !== "Uploads" || filteredClips.length > 0) && (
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
                        {clip.kind === "audio" ? (
                          <span className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[#16323a] px-2 text-[#22d3ee]">
                            <Music2 size={18} />
                            <span className="w-full truncate text-[10px] text-white/80">{clip.name}</span>
                          </span>
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={clip.image}
                            alt={clip.name}
                            className="h-full w-full object-cover"
                          />
                        )}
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
                        {formatTime(clip.duration)}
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
              {selectedText && onUpdateText && (
                <div className="space-y-2 rounded-xl border border-[#a855f7]/50 bg-[#a855f7]/10 p-3">
                  <p className="text-xs font-semibold">
                    Selected text, {formatTime(selectedText.start)} to{" "}
                    {formatTime(selectedText.start + selectedText.duration)}
                  </p>
                  <textarea
                    aria-label="Edit the selected text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="
                      min-h-20 w-full rounded-xl
                      border border-[#2a2a45]
                      bg-[#12121f] p-3
                      text-sm outline-none
                      focus:border-[#a855f7]
                    "
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={!editText.trim() || editText.trim() === selectedText.text}
                      onClick={() => onUpdateText(selectedText.id, editText.trim())}
                      className="flex-1 rounded-full bg-[#a855f7] py-2 text-xs font-semibold disabled:opacity-50"
                    >
                      Update text
                    </button>
                    {onDeleteText && (
                      <button
                        type="button"
                        aria-label="Delete the selected text"
                        onClick={() => onDeleteText(selectedText.id)}
                        className="rounded-full border border-[#2a2a45] px-3 py-2 text-[#a7a5b2] hover:border-[#ec4899] hover:text-white"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] leading-4 text-[#a7a5b2]">
                    Drag it on the timeline to move it, or drag its ends to change how long it shows.
                  </p>
                </div>
              )}

              <p className="text-xs text-[#a7a5b2]">New text is added at the playhead.</p>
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
          ) : activeTool === "Audio" ? (
            <>
              {selectedAudio && (
                <div className="space-y-3 rounded-xl border border-[#22d3ee]/40 bg-[#22d3ee]/10 p-3">
                  <p className="truncate text-xs font-semibold">
                    {selectedAudio.song ? "Song: " : "Sound: "}
                    {selectedAudio.name}
                  </p>
                  <p className="text-[11px] text-[#a7a5b2]">
                    {formatTime(selectedAudio.start)} to{" "}
                    {formatTime(selectedAudio.start + selectedAudio.length)}
                  </p>
                  {onAudioVolume && (
                    <label className="flex items-center gap-2 text-xs">
                      <Volume2 size={14} className="shrink-0 text-[#a7a5b2]" />
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={selectedAudio.volume}
                        aria-label="Volume of the selected sound"
                        onChange={(e) => onAudioVolume(selectedAudio.id, Number(e.target.value))}
                        className="min-w-0 flex-1 accent-[#22d3ee]"
                      />
                      <span className="w-8 text-right">{selectedAudio.volume}%</span>
                    </label>
                  )}
                  {onDeleteAudio && (
                    <button
                      type="button"
                      onClick={() => onDeleteAudio(selectedAudio.id)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#2a2a45] px-3 py-1.5 text-xs text-[#a7a5b2] hover:border-[#ec4899] hover:text-white"
                    >
                      <Trash2 size={13} /> Remove from timeline
                    </button>
                  )}
                </div>
              )}

              {onUpload ? (
                <>
                  <input
                    ref={audioInput}
                    type="file"
                    accept="audio/*"
                    multiple
                    hidden
                    onChange={(e) => {
                      const files = Array.from(e.target.files ?? []);
                      e.target.value = "";
                      if (files.length) onUpload(files);
                    }}
                  />
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => audioInput.current?.click()}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#a855f7] py-2 text-sm font-semibold disabled:opacity-50"
                  >
                    {uploading ? <Loader2 size={14} className="animate-spin" /> : <UploadCloud size={14} />}
                    {uploading ? "Adding files..." : "Upload audio"}
                  </button>
                  <p className="text-[11px] leading-4 text-[#a7a5b2]">
                    Voice-overs, sound effects or more music. Sounds are added at the playhead and play
                    together with the song. While there is audio on the timeline, the videos&apos; own sound is off.
                  </p>

                  {audioUploads.length > 0 ? (
                    <ul className="space-y-2">
                      {audioUploads.map((clip) => (
                        <li
                          key={clip.id}
                          className="flex items-center gap-2 rounded-xl border border-[#2a2a45] bg-[#1e1e32] px-3 py-2"
                        >
                          <Music2 size={14} className="shrink-0 text-[#22d3ee]" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs">{clip.name}</span>
                            <span className="block text-[10px] text-[#a7a5b2]">
                              {formatTime(clip.duration)}
                              {!clip.audioUrl && " · file missing"}
                            </span>
                          </span>
                          <button
                            type="button"
                            aria-label={`Add ${clip.name} at the playhead`}
                            disabled={!clip.audioUrl}
                            onClick={() => onAddClip(clip)}
                            className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#a855f7] disabled:opacity-40"
                          >
                            <Plus size={13} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="py-2 text-center text-xs text-[#a7a5b2]">No audio files yet.</p>
                  )}
                </>
              ) : (
                <p className="text-xs text-[#a7a5b2]">
                  Audio uploads are available when you edit one of your own videos.
                </p>
              )}
            </>
          ) : (activeTool === "Filters" || activeTool === "Effects" || activeTool === "Transitions") ? (
            !selectedClip || !onClipStyle ? (
              <p className="text-xs leading-5 text-[#a7a5b2]">
                Add a clip to the video lane first.
              </p>
            ) : (
              <>
                <p className="text-[11px] leading-4 text-[#a7a5b2]">
                  Changes the clip under the playhead, or the one you click on the timeline.
                </p>
                <p className="truncate text-xs text-[#a7a5b2]">
                  For <span className="font-semibold text-white">{selectedClip.name}</span>,{" "}
                  {formatTime(selectedClip.start)} to {formatTime(selectedClip.start + selectedClip.length)}
                </p>

                {activeTool === "Filters" && (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      {FILTERS.map((item) => {
                        const active = (selectedClip.filter ?? "none") === item.name;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            aria-pressed={active}
                            onClick={() => onClipStyle({ filter: item.name })}
                            className={`overflow-hidden rounded-xl border-2 text-left text-xs ${
                              active ? "border-[#a855f7]" : "border-[#2a2a45] hover:border-[#783bdb]"
                            }`}
                          >
                            {selectedClip.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={selectedClip.image}
                                alt=""
                                style={{ filter: item.css || undefined }}
                                className="aspect-video w-full object-cover"
                              />
                            ) : (
                              <span className="block aspect-video w-full bg-[#2a2a45]" />
                            )}
                            <span className="block px-2 py-1.5">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    {onFilterAll && (
                      <button
                        type="button"
                        onClick={() => onFilterAll(selectedClip.filter ?? "none")}
                        className="w-full rounded-full border border-[#2a2a45] py-2 text-xs font-semibold hover:border-[#a855f7]"
                      >
                        Use this filter on every clip
                      </button>
                    )}
                  </>
                )}

                {activeTool === "Effects" && (
                  <div className="flex flex-col gap-2">
                    {EFFECTS.map((item) => {
                      const active = (selectedClip.effect ?? "none") === item.name;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onClipStyle({ effect: item.name })}
                          className={`rounded-xl border-2 px-3 py-2 text-left ${
                            active ? "border-[#a855f7] bg-[#a855f7]/10" : "border-[#2a2a45] hover:border-[#783bdb]"
                          }`}
                        >
                          <span className="block text-sm font-semibold">{item.label}</span>
                          <span className="block text-[11px] text-[#a7a5b2]">{item.description}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeTool === "Transitions" && (
                  <>
                    <p className="text-[11px] leading-4 text-[#a7a5b2]">
                      How this clip comes in from the clip before it, or from black at the start.
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {TRANSITIONS.map((item) => {
                        const active = (selectedClip.transition?.type ?? "none") === item.name;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              onClipStyle({
                                transition: {
                                  type: item.name,
                                  duration: selectedClip.transition?.duration ?? defaultTransitionSeconds,
                                },
                              })
                            }
                            className={`rounded-xl border-2 p-3 text-xs ${
                              active ? "border-[#a855f7] bg-[#a855f7]/10" : "border-[#2a2a45] hover:border-[#783bdb]"
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                    {selectedClip.transition && selectedClip.transition.type !== "none" && (
                      <label className="block text-xs">
                        <span className="mb-1 flex justify-between">
                          <span>Length</span>
                          <span>{selectedClip.transition.duration.toFixed(1)} s</span>
                        </span>
                        <input
                          type="range"
                          min={0.2}
                          max={Math.max(0.2, Math.min(3, selectedClip.length))}
                          step={0.1}
                          value={selectedClip.transition.duration}
                          aria-label="Transition length"
                          onChange={(e) =>
                            onClipStyle({
                              transition: {
                                type: selectedClip.transition?.type ?? "fade",
                                duration: Number(e.target.value),
                              },
                            })
                          }
                          className="w-full accent-[#a855f7]"
                        />
                      </label>
                    )}
                  </>
                )}
              </>
            )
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
              Choose a tool on the left.
            </p>
          )}
        </div>
      )}
    </aside>
  );
}
