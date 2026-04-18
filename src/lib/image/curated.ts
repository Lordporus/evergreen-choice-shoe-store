/**
 * Image System — Curated Image Map
 *
 * Hand-picked, high-quality images for known products and categories.
 * This is the FASTEST path — zero API calls, instant load.
 *
 * Add real product image URLs here as the catalog grows.
 * These should be stable CDN URLs that won't break.
 */

// ─── Product-level overrides (highest priority) ────────────────────
const PRODUCT_IMAGES: Record<string, string> = {
  // Example: map product IDs to their real images
  // 'shoe-001': 'https://cdn.shopify.com/.../meadow-sneaker.jpg',
};

// ─── Category fallback images (curated, high-quality) ──────────────
const CATEGORY_IMAGES: Record<string, string[]> = {
  fashion: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1200&q=80',
  ],
  food: [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80',
  ],
  tech: [
    'https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
  ],
  lifestyle: [
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
  ],
  outdoor: [
    'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1200&q=80',
  ],
};

// ─── Deterministic selection (same ID → same image) ────────────────

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

/**
 * Look up a curated image for a given product ID + category.
 * Returns null if nothing curated is available.
 */
export function getCuratedImage(
  productId: string,
  category?: string
): string | null {
  // 1. Exact product match
  if (PRODUCT_IMAGES[productId]) {
    return PRODUCT_IMAGES[productId];
  }

  // 2. Category pool — pick deterministically by hashing the ID
  const pool = CATEGORY_IMAGES[category ?? ''];
  if (pool && pool.length > 0) {
    return pool[hashCode(productId) % pool.length];
  }

  return null;
}
