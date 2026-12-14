const BASE =
  process.env.NEXT_PUBLIC_MEDIA_BASE_URL ??
  'https://qc5g8lykrw5j5imf.public.blob.vercel-storage.com/bitbasel-2026-photo-library';

/** URL for a thumbnail image (t/{k}.jpg). */
export const thumbUrl = (k: string): string =>
  `${BASE}/t/${encodeURIComponent(k)}.jpg`;

/** URL for a full/web-size image (f/{k}.jpg, ~2000px). */
export const fullUrl = (k: string): string =>
  `${BASE}/f/${encodeURIComponent(k)}.jpg`;

/** Download URL for the web-size image (Vercel Blob serves Content-Disposition: attachment). */
export const downloadUrl = (k: string): string =>
  `${BASE}/f/${encodeURIComponent(k)}.jpg?download=1`;

/** URL for a video file (v/{name}). */
export const videoUrl = (name: string): string =>
  `${BASE}/v/${encodeURIComponent(name)}`;

/** URL for a video poster image (v/{name}). */
export const videoPosterUrl = (name: string): string =>
  `${BASE}/v/${encodeURIComponent(name)}`;
