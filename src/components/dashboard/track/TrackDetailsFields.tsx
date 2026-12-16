"use client";

import ArtworkPicker from "./ArtworkPicker";

export interface TrackDetails {
  name: string;
  artistName: string;
  artwork: File | null;
}

const inputClass =
  "h-11 w-full rounded-[10px] border border-[#2a2a45] bg-[#1e1e32] px-4 text-sm text-white outline-none placeholder:text-[#a7a5b2] focus:border-[#a855f7] disabled:opacity-60";

export default function TrackDetailsFields({
  details,
  disabled = false,
  onChange,
  onError,
}: {
  details: TrackDetails;
  disabled?: boolean;
  onChange: (details: TrackDetails) => void;
  onError: (message: string) => void;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <ArtworkPicker
        file={details.artwork}
        disabled={disabled}
        onSelect={(artwork) => onChange({ ...details, artwork })}
        onError={onError}
      />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="track-name" className="text-sm font-medium">
            Song title
          </label>
          <input
            id="track-name"
            value={details.name}
            maxLength={300}
            disabled={disabled}
            placeholder="Enter the song title"
            onChange={(event) => onChange({ ...details, name: event.target.value })}
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="track-artist" className="text-sm font-medium">
            Artist name
          </label>
          <input
            id="track-artist"
            value={details.artistName}
            maxLength={300}
            disabled={disabled}
            placeholder="Enter the artist name"
            onChange={(event) => onChange({ ...details, artistName: event.target.value })}
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}
