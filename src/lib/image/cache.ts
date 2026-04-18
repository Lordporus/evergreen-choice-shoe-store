/**
 * Image System — Simple In-Memory Cache
 *
 * No IndexedDB. No TTL expiry logic. Just a Map.
 * Same product = same image for the entire session.
 */

import type { CacheEntry } from './types';

const cache = new Map<string, CacheEntry>();
const inflight = new Map<string, Promise<string>>();

function key(id: string, orientation?: string): string {
  return `${id}:${orientation ?? 'any'}`;
}

export function cacheGet(id: string, orientation?: string): CacheEntry | null {
  return cache.get(key(id, orientation)) ?? null;
}

export function cacheSet(id: string, entry: CacheEntry, orientation?: string): void {
  cache.set(key(id, orientation), entry);
}

/** Deduplicate concurrent requests for the same product. */
export function getInflight(id: string, orientation?: string): Promise<string> | null {
  return inflight.get(key(id, orientation)) ?? null;
}

export function setInflight(id: string, promise: Promise<string>, orientation?: string): void {
  inflight.set(key(id, orientation), promise);
}

export function clearInflight(id: string, orientation?: string): void {
  inflight.delete(key(id, orientation));
}
