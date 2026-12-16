"use client";

import { useSyncExternalStore } from "react";

import type { User } from "@/types";

export interface Session {
  token: string;
  user: User;
}

const STORAGE_KEY = "getmfoni-session";
const CHANGE_EVENT = "getmfoni-session-change";

let cachedRaw: string | null = null;
let cachedSession: Session | null = null;

/** Returns the same object until the stored value changes. */
export function getSession(): Session | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedSession = raw ? (JSON.parse(raw) as Session) : null;
    } catch {
      cachedSession = null;
    }
  }
  return cachedSession;
}

export function setSession(session: Session | null) {
  if (session) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** `undefined` while the page is still hydrating, `null` when signed out. */
export function useSession(): Session | null | undefined {
  return useSyncExternalStore<Session | null | undefined>(
    subscribe,
    getSession,
    () => undefined,
  );
}

/** The page to open after signing in. Only paths on this site are accepted. */
export function getNextPath(): string {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && /^\/(?![/\\])/.test(next) ? next : "/dashboard";
}
