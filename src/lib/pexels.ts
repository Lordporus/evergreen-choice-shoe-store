/**
 * Pexels API Service for fetching real images.
 */

// @ts-ignore
const PEXELS_API_KEY = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_PEXELS_API_KEY : undefined;

if (!PEXELS_API_KEY) {
  console.warn('Pexels API key missing. Using fallbacks.');
}

// Simple cache to avoid redundant fetches
const imageCache = new Map<string, string>();
const pendingRequests = new Map<string, Promise<string>>();

// Category-based static fallbacks
const CATEGORY_FALLBACKS: Record<string, string> = {
  fashion: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
  food: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
  tech: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&w=1200&q=80',
  lifestyle: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
  default: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80'
};

/**
 * Enhances a search query for better eCommerce relevance and realism.
 */
export function enhanceQuery(query: string, category?: string): string {
  const impactKeywords = "product photo, white background, soft shadow, high detail";
  const q = query.toLowerCase();

  if (category === 'fashion' || q.includes('shoe') || q.includes('sneaker')) {
    return `${query}, ${impactKeywords}, studio lighting`;
  } else if (category === 'food') {
    return `${query}, food photography, close-up, ${impactKeywords}`;
  } else if (category === 'tech') {
    return `${query}, ${impactKeywords}, minimal`;
  }
  
  return `${query}, ${impactKeywords}`;
}

/**
 * Returns a stable, deterministic fallback image based on product ID and category.
 */
export function getFallbackImage(id: string = 'default', category: string = 'product'): string {
  // Use the full ID/query as seed to ensure variety across sections
  // Picsum supports any string as a seed
  return `https://picsum.photos/seed/${encodeURIComponent(id)}/800/800`;
}

/**
 * Internal fetcher with retry logic.
 */
async function performPexelsFetch(
  query: string,
  orientation: 'landscape' | 'portrait' | 'square',
  signal?: AbortSignal,
  retries = 0
): Promise<string> {
  if (!PEXELS_API_KEY) {
    throw new Error('No API Key');
  }

  // Add a 10s timeout to the fetch
  const timeoutController = new AbortController();
  const timeoutId = setTimeout(() => timeoutController.abort(), 10000);
  
  // Merge signals if possible, or just use timeout
  const fetchSignal = signal ? signal : timeoutController.signal;

  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=5&orientation=${orientation}`,
      { 
        headers: { Authorization: PEXELS_API_KEY },
        signal: fetchSignal
      }
    );
    
    clearTimeout(timeoutId);

    if (res.status === 429 && retries < 1) {
      if (signal?.aborted) throw new Error('AbortError');
      await new Promise(r => setTimeout(r, 2000));
      if (signal?.aborted) throw new Error('AbortError');
      return performPexelsFetch(query, orientation, signal, retries + 1);
    }

    if (!res.ok) throw new Error(`Pexels API error: ${res.status}`);

    const data = await res.json();
    if (data.photos && data.photos.length > 0) {
      const photo = data.photos[Math.floor(Math.random() * data.photos.length)];
      return photo.src.large2x;
    }
    throw new Error('No photos found');
  } catch (e) {
    clearTimeout(timeoutId);
    throw e;
  }
}

/**
 * Public API for fetching Pexels images with caching and request deduplication.
 */
export async function fetchPexelsImage(
  query: string, 
  category?: string,
  id?: string,
  orientation: 'landscape' | 'portrait' | 'square' = 'landscape',
  signal?: AbortSignal
): Promise<string> {
  const enhancedQuery = enhanceQuery(query, category);
  // Improved cache key to prevent mismatch across categories and orientations
  const cacheKey = id 
    ? `prod-${id}-${category || 'none'}-${orientation}` 
    : `q-${enhancedQuery}-${orientation}`;
  
  // 1. Check persistent cache
  if (imageCache.has(cacheKey)) return imageCache.get(cacheKey)!;
  
  // 2. Check for in-flight requests to deduplicate
  if (pendingRequests.has(cacheKey)) return pendingRequests.get(cacheKey)!;

  const fetchPromise = (async () => {
    try {
      const url = await performPexelsFetch(enhancedQuery, orientation, signal);
      imageCache.set(cacheKey, url);
      return url;
    } catch (e) {
      if (e instanceof Error && e.name === 'AbortError') throw e;
      return getFallbackImage(id || query, category);
    }
  })();

  pendingRequests.set(cacheKey, fetchPromise);
  try {
    return await fetchPromise;
  } finally {
    pendingRequests.delete(cacheKey);
  }
}
