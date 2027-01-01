"use client";

import { useEffect, useState } from "react";

import { api, errorMessage } from "@/lib/api";
import { closeRotor, openRotor } from "@/lib/rotor";

/** Opens the artist's own videos in Rotor, to continue, pay for or download them. */
export default function OpenVideosButton() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => closeRotor, []);

  const open = async () => {
    setBusy(true);
    setError("");
    try {
      await openRotor({ tracks: await api.tracks(), onError: setError });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        disabled={busy}
        onClick={open}
        className="cursor-pointer rounded-full border border-[#783bdb] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#783bdb]/15 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {busy ? "Opening..." : "Open my videos"}
      </button>
      {error && (
        <p role="alert" className="max-w-xs text-right text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
