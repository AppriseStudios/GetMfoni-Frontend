/** Shapes returned by the backend (see backend/app/schemas.py). */

export interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
}

export interface AuthResult {
  access_token: string;
  user: User;
}

/** Opens Rotor's embed as the signed-in artist. */
export interface RotorSession {
  client_id: string;
  access_token: string;
}

export interface Track {
  id: string;
  name: string;
  artist_name: string;
  audio_url: string;
  audio_size: number | null;
  artwork_url: string | null;
  artwork_size: number | null;
  status: "processing" | "ready" | "failed";
  error: string | null;
  created_at: string;
}

export interface StyleVariant {
  id: number;
  title: string;
  preview: string | null;
  aspect_ratio: string;
}

export interface Style {
  id: number;
  title: string;
  preview: string | null;
  variants: StyleVariant[];
}

export interface VideoOutput {
  id: number;
  video_url: string | null;
  style_id: number | null;
  variant_id: number | null;
  progress: number | null;
  aspect_ratio: string | null;
}

export interface VideoSet {
  video_id: number | null;
  outputs: VideoOutput[];
}

export type OrderStatus =
  | "pending_payment"
  | "paid"
  | "rendering"
  | "completed"
  | "failed"
  | "cancelled";

export interface Order {
  id: string;
  track_id: string;
  track_name: string;
  artist_name: string;
  artwork_url: string | null;
  style_id: number;
  style_title: string;
  variant_id: number;
  aspect_ratio: string;
  amount_cents: number;
  currency: string;
  status: OrderStatus;
  progress: number;
  error: string | null;
  created_at: string;
}

export interface OrderCreated {
  order: Order;
  checkout_url: string | null;
}

export interface Price {
  amount_cents: number;
  currency: string;
  test_mode: boolean;
}
