/**
 * useProductImage — Simplified React hook for the image system.
 *
 * Curated → Pexels → Picsum. That's it.
 */

import { useState, useEffect, useCallback } from 'react';
import { getFinalImage } from '../lib/image';
import type { ProductDescriptor } from '../lib/image';

interface UseProductImageResult {
  src: string | null;
  isLoading: boolean;
  error: boolean;
  retry: () => void;
}

export function useProductImage(
  query: string,
  options?: {
    id?: string;
    category?: ProductDescriptor['category'];
    orientation?: 'landscape' | 'portrait' | 'square';
  }
): UseProductImageResult {
  const [src, setSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const id = options?.id ?? query;
  const category = options?.category;
  const orientation = options?.orientation ?? 'landscape';

  useEffect(() => {
    let cancelled = false;

    setIsLoading(true);
    setError(false);

    getFinalImage({ id, query, category, orientation })
      .then((url) => {
        if (!cancelled) {
          setSrc(url);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setIsLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [query, id, category, orientation, retryCount]);

  const retry = useCallback(() => setRetryCount((c) => c + 1), []);

  return { src, isLoading, error, retry };
}

/** Backward-compat: old hook name still works. */
export function usePexelsImage(
  query: string,
  category?: string,
  id?: string,
  orientation: 'landscape' | 'portrait' | 'square' = 'landscape'
) {
  const result = useProductImage(query, { id, category: category as any, orientation });
  return { src: result.src, isLoading: result.isLoading, error: result.error };
}
