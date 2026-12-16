"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { ApiError } from "@/lib/api";

interface State<T> {
  key: string | null;
  data?: T;
  error?: unknown;
}

const RETRY_MS = 10_000;

/**
 * Load data and optionally keep polling it.
 *
 * `key` identifies the request: it reloads when the key changes, and null means
 * "not yet". `poll` returns the delay before the next load, or null to stop.
 */
export function useApi<T>(
  key: string | null,
  load: () => Promise<T>,
  poll?: (data: T) => number | null,
) {
  const [state, setState] = useState<State<T>>({ key: null });
  const [version, setVersion] = useState(0);
  const latest = useRef({ load, poll });

  useEffect(() => {
    latest.current = { load, poll };
  });

  useEffect(() => {
    if (key === null) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const run = async () => {
      try {
        const data = await latest.current.load();
        if (!active) return;
        setState({ key, data });
        const delay = latest.current.poll?.(data);
        if (delay) timer = setTimeout(run, delay);
      } catch (error) {
        if (!active) return;
        setState((previous) => ({
          key,
          data: previous.key === key ? previous.data : undefined,
          error,
        }));
        // Keep polling through a dropped connection or a server hiccup.
        const temporary =
          error instanceof ApiError && (error.status === 0 || error.status >= 500);
        if (latest.current.poll && temporary) timer = setTimeout(run, RETRY_MS);
      }
    };

    void run();
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [key, version]);

  const reload = useCallback(() => setVersion((value) => value + 1), []);
  const current: State<T> = state.key === key ? state : { key };

  return {
    data: current.data,
    error: current.error,
    loading: current.data === undefined && current.error === undefined,
    reload,
  };
}
