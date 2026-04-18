/**
 * Image System — Types (Simplified)
 */

/** Describes a product that needs an image. */
export interface ProductDescriptor {
  id: string;
  query: string;
  category?: 'fashion' | 'food' | 'tech' | 'lifestyle' | 'outdoor';
  orientation?: 'landscape' | 'portrait' | 'square';
}

/** Cached image entry. */
export interface CacheEntry {
  url: string;
  source: 'curated' | 'pexels' | 'picsum';
  cachedAt: number;
}
