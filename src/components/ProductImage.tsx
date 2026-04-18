/**
 * ProductImage — Clean image component.
 *
 * Skeleton → fade-in → done. No dev badges, no source tracking.
 */

import { useState, useEffect } from 'react';
import { useProductImage } from '../hooks/useProductImage';

interface ProductImageProps {
  query: string;
  id?: string;
  category?: 'fashion' | 'food' | 'tech' | 'lifestyle' | 'outdoor';
  orientation?: 'landscape' | 'portrait' | 'square';
  alt?: string;
  className?: string;
  priority?: boolean;
}

export default function ProductImage({
  query,
  id,
  category,
  orientation = 'landscape',
  alt = 'Product image',
  className = '',
  priority = false,
}: ProductImageProps) {
  const { src, isLoading, error } = useProductImage(query, { id, category, orientation });
  const [imgLoaded, setImgLoaded] = useState(false);
  const [timedOut, setTimedOut] = useState(false);

  const fallback = `https://picsum.photos/seed/${encodeURIComponent(id ?? query)}/800/800`;
  const displaySrc = src || fallback;

  // Safety timeout — show something after 5s no matter what
  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), 5000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (error) setImgLoaded(true);
  }, [error]);

  const revealed = imgLoaded || timedOut;

  return (
    <figure
      className={`product-image-container relative overflow-hidden ${className} ${
        isLoading && !revealed ? 'skeleton' : ''
      }`}
      role="img"
      aria-label={alt}
      style={{ margin: 0 }}
    >
      <img
        src={displaySrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setImgLoaded(true)}
        onError={() => setImgLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          revealed ? 'opacity-100' : 'opacity-0'
        }`}
        referrerPolicy="no-referrer"
      />

      {error && !src && (
        <div className="absolute inset-0 flex items-center justify-center bg-charcoal/5 text-charcoal/20 text-xs font-mono">
          Image unavailable
        </div>
      )}
    </figure>
  );
}
