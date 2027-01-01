import { getSession, setSession } from "@/lib/session";
import type {
  AuthResult,
  Order,
  OrderCreated,
  Price,
  RotorSession,
  Style,
  Track,
  VideoSet,
} from "@/types";

export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "https://getmfony-backend.onrender.com"
).replace(/\/+$/, "");

export class ApiError extends Error {
  /** HTTP status, or 0 when the server could not be reached. */
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function toApiError(status: number, body: unknown): ApiError {
  const detail = (body as { detail?: unknown } | null)?.detail;
  if (typeof detail === "string") return new ApiError(status, detail);
  // Validation errors arrive as a list: [{ msg: "..." }]
  if (Array.isArray(detail) && typeof detail[0]?.msg === "string") {
    return new ApiError(status, detail[0].msg);
  }
  return new ApiError(status, "Something went wrong. Please try again.");
}

const unreachable = () =>
  new ApiError(0, "Could not reach the server. Check your connection and try again.");

/** A 401 for the token we sent means it expired: sign out, and the route guard opens the sign-in page. */
function handleExpired(status: number, token: string | undefined) {
  if (status === 401 && token && getSession()?.token === token) {
    setSession(null);
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const token = getSession()?.token;
  const isForm = body instanceof FormData;
  let response: Response;

  try {
    response = await fetch(`${API_URL}/api${path}`, {
      method,
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(body !== undefined && !isForm && { "Content-Type": "application/json" }),
      },
      body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
    });
  } catch {
    throw unreachable();
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    handleExpired(response.status, token);
    throw toApiError(response.status, data);
  }
  return data as T;
}

export interface TrackUpload {
  name: string;
  artistName: string;
  audio: File;
  artwork: File;
}

/** XMLHttpRequest, because fetch cannot report upload progress. */
function uploadTrack(
  upload: TrackUpload,
  onProgress?: (percent: number) => void,
): Promise<Track> {
  const form = new FormData();
  form.append("name", upload.name);
  form.append("artist_name", upload.artistName);
  form.append("audio", upload.audio);
  form.append("artwork", upload.artwork);
  const token = getSession()?.token;

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_URL}/api/tracks`);
    if (token) xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress?.(Math.round((event.loaded / event.total) * 100));
      }
    };
    xhr.onerror = () => reject(unreachable());
    xhr.onload = () => {
      let data: unknown = null;
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        // Not JSON: toApiError falls back to a general message.
      }
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(data as Track);
      } else {
        handleExpired(xhr.status, token);
        reject(toApiError(xhr.status, data));
      }
    };
    xhr.send(form);
  });
}

const pendingSets = new Map<string, Promise<VideoSet>>();
const requestedSets = new Set<string>();

/**
 * Read a set of trailers or previews, asking for it to be made the first time.
 * Creation is requested once per page load, however often this is polled.
 */
function ensureVideoSet(path: string, createPath: string, body?: unknown): Promise<VideoSet> {
  const pending = pendingSets.get(path);
  if (pending) return pending;

  const load = async (): Promise<VideoSet> => {
    const existing = await request<VideoSet>("GET", path).catch((error) => {
      if (error instanceof ApiError && error.status === 404) return null;
      throw error;
    });
    if (existing?.outputs.length) return existing;
    if (requestedSets.has(path)) return { video_id: null, outputs: [] };
    const created = await request<VideoSet>("POST", createPath, body);
    requestedSets.add(path);
    return created;
  };

  const promise = load().finally(() => pendingSets.delete(path));
  pendingSets.set(path, promise);
  return promise;
}

const id = encodeURIComponent;

export const api = {
  register: (email: string, password: string, name: string) =>
    request<AuthResult>("POST", "/auth/register", { email, password, name }),
  login: (email: string, password: string) =>
    request<AuthResult>("POST", "/auth/login", { email, password }),

  rotorSession: () => request<RotorSession>("POST", "/rotor/session"),

  tracks: () => request<Track[]>("GET", "/tracks"),
  track: (trackId: string) => request<Track>("GET", `/tracks/${id(trackId)}`),
  uploadTrack,
  renameTrack: (trackId: string, name: string) =>
    request<Track>("PATCH", `/tracks/${id(trackId)}`, { name }),
  deleteTrack: (trackId: string) => request<null>("DELETE", `/tracks/${id(trackId)}`),
  retryTrack: (trackId: string) => request<Track>("POST", `/tracks/${id(trackId)}/retry`),
  setArtwork: (trackId: string, artwork: File) => {
    const form = new FormData();
    form.append("artwork", artwork);
    return request<Track>("POST", `/tracks/${id(trackId)}/artwork`, form);
  },

  styles: () => request<Style[]>("GET", "/styles"),
  trailers: (trackId: string) =>
    ensureVideoSet(`/tracks/${id(trackId)}/trailers`, `/tracks/${id(trackId)}/trailers`),
  previews: (trackId: string, styleId: number) =>
    ensureVideoSet(
      `/tracks/${id(trackId)}/previews/${styleId}`,
      `/tracks/${id(trackId)}/previews`,
      { style_id: styleId },
    ),

  price: () => request<Price>("GET", "/price"),
  orders: () => request<Order[]>("GET", "/orders"),
  order: (orderId: string) => request<Order>("GET", `/orders/${id(orderId)}`),
  createOrder: (trackId: string, styleId: number, variantId: number) =>
    request<OrderCreated>("POST", "/orders", {
      track_id: trackId,
      style_id: styleId,
      variant_id: variantId,
    }),
  checkout: (orderId: string) =>
    request<OrderCreated>("POST", `/orders/${id(orderId)}/checkout`),
  devPay: (orderId: string) => request<Order>("POST", `/orders/${id(orderId)}/dev-pay`),
  deleteOrder: (orderId: string) => request<null>("DELETE", `/orders/${id(orderId)}`),
  videoUrl: (orderId: string) =>
    request<{ url: string }>("GET", `/orders/${id(orderId)}/download`),
};

/**
 * Uploaded files carry the backend's PUBLIC_BASE_URL, which exists for Rotor and
 * may be a tunnel. The browser loads them from the API address instead.
 */
export function mediaUrl(url: string): string {
  return `${API_URL}${new URL(url, API_URL).pathname}`;
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}
