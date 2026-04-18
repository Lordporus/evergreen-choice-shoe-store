import { useState, useEffect, useCallback } from 'react';
import { getFinalVideo, type ProductDescriptor } from '../lib/image';

interface UseProductVideoResult {
  src: string | null;
  isLoading: boolean;
  error: boolean;
  retry: () => void;
}

export function useProductVideo(
  query: string,
  options?: {
    id?: string;
    category?: ProductDescriptor['category'];
    orientation?: 'landscape' | 'portrait' | 'square';
  }
): UseProductVideoResult {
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

    getFinalVideo({ id, query, category, orientation })
      .then((url) => {
        if (!cancelled) {
          if (url) {
            setSrc(url);
          } else {
            setError(true);
          }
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
