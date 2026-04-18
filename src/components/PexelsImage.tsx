/**
 * PexelsImage — Backward-compatible wrapper.
 *
 * This now delegates to ProductImage, which uses the full
 * Smart Image System (web extraction → Pexels → Unsplash → Picsum).
 *
 * All existing imports of PexelsImage continue to work unchanged.
 */

import ProductImage from './ProductImage';

interface PexelsImageProps {
  query: string;
  id?: string;
  category?: 'fashion' | 'food' | 'tech' | 'lifestyle';
  orientation?: 'landscape' | 'portrait' | 'square';
  alt?: string;
  className?: string;
  priority?: boolean;
}

export default function PexelsImage(props: PexelsImageProps) {
  return <ProductImage {...props} />;
}
