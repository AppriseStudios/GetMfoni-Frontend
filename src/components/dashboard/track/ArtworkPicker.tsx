"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus } from "lucide-react";

import { ARTWORK_ACCEPT, MAX_ARTWORK_MB, checkArtworkFile } from "@/lib/audio";

export default function ArtworkPicker({
  file,
  disabled = false,
  onSelect,
  onError,
}: {
  file: File | null;
  disabled?: boolean;
  onSelect: (file: File) => void;
  onError: (message: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const urlRef = useRef<string | null>(null);
  const [preview, setPreview] = useState<{ file: File; url: string } | null>(null);

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  const handleFile = (selected: File | undefined) => {
    if (!selected || disabled) return;
    const problem = checkArtworkFile(selected);
    if (problem) {
      onError(problem);
      return;
    }
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = URL.createObjectURL(selected);
    setPreview({ file: selected, url: urlRef.current });
    onSelect(selected);
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={ARTWORK_ACCEPT}
        aria-label="Cover artwork file"
        className="hidden"
        onChange={(event) => {
          handleFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          handleFile(event.dataTransfer.files[0]);
        }}
        className="flex size-[132px] shrink-0 cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-dashed border-[#4a2a7a] bg-[#a855f7]/[0.04] text-center transition-colors hover:border-[#c084fc] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {file && preview?.file === file ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview.url} alt="Selected cover artwork" className="size-full object-cover" />
        ) : (
          <>
            <ImagePlus size={24} className="text-[#a855f7]" />
            <span className="text-xs font-semibold text-white">Add cover art</span>
            <span className="px-2 text-[11px] leading-4 text-[#a7a5b2]">
              JPG, PNG or GIF, max {MAX_ARTWORK_MB} MB
            </span>
          </>
        )}
      </button>
    </>
  );
}
