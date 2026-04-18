import { useState, useEffect } from 'react';
import { useProductVideo } from '../hooks/useProductVideo';

interface ProductVideoProps {
  query: string;
  id?: string;
  category?: 'fashion' | 'food' | 'tech' | 'lifestyle' | 'outdoor';
  orientation?: 'landscape' | 'portrait' | 'square';
  className?: string;
}

export default function ProductVideo({
  query,
  id,
  category,
  orientation = 'landscape',
  className = '',
}: ProductVideoProps) {
  const { src, isLoading, error } = useProductVideo(query, { id, category, orientation });
  const [videoReady, setVideoReady] = useState(false);

  // If video errored/not-found early, we just stop skeleton
  useEffect(() => {
    if (error) setVideoReady(true);
  }, [error]);

  const revealed = videoReady;

  return (
    <figure
      className={`product-video-container relative overflow-hidden bg-charcoal/5 ${className} ${
        isLoading && !revealed ? 'skeleton' : ''
      }`}
      style={{ margin: 0 }}
    >
      {src && !error && (
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            revealed ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {error && !src && (
         <div className="absolute inset-0 flex items-center justify-center text-charcoal/20 text-xs font-mono bg-charcoal/5">
           No Video Available
         </div>
      )}
    </figure>
  );
}
