import React from 'react';
import '@google/model-viewer';

interface ShoeViewerProps {
  className?: string;
}

export default function ShoeViewer({ className = '' }: ShoeViewerProps) {
  return (
    <div className={`relative ${className}`}>
      {/* @ts-ignore */}
      <model-viewer
        src="https://modelviewer.dev/shared-assets/models/Astronaut.glb" // Placeholder model
        ios-src=""
        poster="https://modelviewer.dev/shared-assets/models/poster-astronaut.png"
        alt="A 3D model of a shoe"
        shadow-intensity="1"
        camera-controls
        auto-rotate
        ar
        style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
      >
        <div slot="poster" className="absolute inset-0 flex items-center justify-center bg-[var(--bg-secondary)]">
          <div className="w-8 h-8 border-2 border-[var(--accent-green)] border-t-transparent rounded-full animate-spin" />
        </div>
      {/* @ts-ignore */}
      </model-viewer>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full border border-charcoal/5 shadow-sm pointer-events-none">
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-green)] animate-pulse" />
        <span className="text-[10px] font-mono uppercase tracking-widest text-charcoal/60">3D Interactive</span>
      </div>
    </div>
  );
}
