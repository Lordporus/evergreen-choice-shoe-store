/**
 * Image System — Simplified Orchestrator
 *
 * Three layers, strict order:
 *   1. Curated map   → instant, zero API cost
 *   2. Pexels API    → real stock photography
 *   3. Picsum seeded → deterministic fallback, never breaks
 *
 * Guarantees:
 *   - Always returns a URL (never empty)
 *   - Same product → same image (cache + deterministic hash)
 *   - Never blocks UI (async + 6s hard timeout)
 *   - No expensive API calls (no Google CSE, no scoring)
 */

import type { ProductDescriptor } from './types';
import { cacheGet, cacheSet, getInflight, setInflight, clearInflight } from './cache';
import { getCuratedImage } from './curated';

// @ts-ignore — Vite env
const PEXELS_KEY: string | undefined =
  typeof import.meta !== 'undefined' && (import.meta as any).env
    ? (import.meta as any).env.VITE_PEXELS_API_KEY
    : undefined;

// ─── Query Enhancer (kept from original) ───────────────────────────

function enhanceQuery(query: string, category?: string): string {
  const base = 'product photo, clean background, high detail';
  switch (category) {
    case 'fashion': return `${query}, ${base}, studio lighting, fashion`;
    case 'food':    return `${query}, ${base}, food photography, close-up`;
    case 'tech':    return `${query}, ${base}, minimal, tech`;
    case 'outdoor': return `${query}, ${base}, nature, outdoor gear`;
    default:        return `${query}, ${base}`;
  }
}

// ─── Pexels Fetcher ────────────────────────────────────────────────

async function fetchPexels(
  query: string,
  orientation: string,
  signal?: AbortSignal
): Promise<string | null> {
  if (!PEXELS_KEY) return null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=3&orientation=${orientation}`,
      {
        headers: { Authorization: PEXELS_KEY },
        signal: signal ?? controller.signal,
      }
    );

    clearTimeout(timeout);
    if (!res.ok) return null;

    const data = await res.json();
    if (!data.photos?.length) return null;

    // Pick first result (Pexels already ranks by relevance)
    return data.photos[0].src.large2x || data.photos[0].src.large;
  } catch {
    return null;
  }
}

// ─── Picsum Fallback (always works) ────────────────────────────────

function getPicsumUrl(seed: string): string {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/800/800`;
}

// ─── Main Entry Point ──────────────────────────────────────────────

export async function getFinalImage(product: ProductDescriptor): Promise<string> {
  const orientation = product.orientation ?? 'landscape';

  // 0. Cache hit → instant
  const cached = cacheGet(product.id, orientation);
  if (cached) return cached.url;

  // 0b. Deduplicate concurrent calls
  const pending = getInflight(product.id, orientation);
  if (pending) return pending;

  const promise = (async (): Promise<string> => {
    // 1. Curated map → instant, zero cost
    const curated = getCuratedImage(product.id, product.category);
    if (curated) {
      cacheSet(product.id, { url: curated, source: 'curated', cachedAt: Date.now() }, orientation);
      return curated;
    }

    // 2. Pexels API → real stock photography
    const enhanced = enhanceQuery(product.query, product.category);
    const pexels = await fetchPexels(enhanced, orientation);
    if (pexels) {
      cacheSet(product.id, { url: pexels, source: 'pexels', cachedAt: Date.now() }, orientation);
      return pexels;
    }

    // 3. Picsum → deterministic fallback, always works
    const picsum = getPicsumUrl(product.id);
    cacheSet(product.id, { url: picsum, source: 'picsum', cachedAt: Date.now() }, orientation);
    return picsum;
  })();

  setInflight(product.id, promise, orientation);

  try {
    // Hard timeout: if everything hangs, return Picsum immediately
    return await Promise.race([
      promise,
      new Promise<string>((resolve) =>
        setTimeout(() => resolve(getPicsumUrl(product.id)), 6000)
      ),
    ]);
  } finally {
    clearInflight(product.id, orientation);
  }
}

// ─── Pexels Video Fetcher ──────────────────────────────────────────

async function fetchPexelsVideo(
  query: string,
  orientation: string,
  signal?: AbortSignal
): Promise<string | null> {
  if (!PEXELS_KEY) return null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(
      `https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=3&orientation=${orientation}`,
      {
        headers: { Authorization: PEXELS_KEY },
        signal: signal ?? controller.signal,
      }
    );

    clearTimeout(timeout);
    if (!res.ok) return null;

    const data = await res.json();
    if (!data.videos?.length) return null;

    // Pick highest quality HD video file from the first result
    const videoResult = data.videos[0];
    if (!videoResult.video_files?.length) return null;

    const hdFile = videoResult.video_files.find((f: any) => f.quality === 'hd') || videoResult.video_files[0];
    return hdFile.link;
  } catch {
    return null;
  }
}

export async function getFinalVideo(product: ProductDescriptor): Promise<string | null> {
  const orientation = product.orientation ?? 'landscape';
  const videoId = product.id + '-video';

  const cached = cacheGet(videoId, orientation);
  if (cached) return cached.url;

  const pending = getInflight(videoId, orientation);
  if (pending) return pending;

  // No enhanceQuery for video—we want the raw semantic search to get exact real videos
  const promise = (async (): Promise<string | null> => {
    const pexels = await fetchPexelsVideo(product.query, orientation);
    if (pexels) {
      cacheSet(videoId, { url: pexels, source: 'pexels', cachedAt: Date.now() }, orientation);
      return pexels;
    }
    return null;
  })();

  setInflight(videoId, promise, orientation);

  try {
    return await Promise.race([
      promise,
      new Promise<string | null>((resolve) =>
        setTimeout(() => resolve(null), 6000)
      ),
    ]);
  } finally {
    clearInflight(videoId, orientation);
  }
}

