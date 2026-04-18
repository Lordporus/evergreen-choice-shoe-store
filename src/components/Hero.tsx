import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import PexelsImage from './PexelsImage';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col md:flex-row overflow-hidden">
      {/* Left: Image */}
      <div className="w-full md:w-[55%] h-[50vh] md:h-full relative overflow-hidden">
        <PexelsImage 
          query="sustainable shoes lifestyle outdoors natural light"
          id="hero-main"
          orientation="landscape"
          className="w-full h-full"
          priority
        />
        <div className="absolute inset-0 bg-charcoal/10 mix-blend-multiply" />
      </div>

      {/* Right: Content */}
      <div className="w-full md:w-[45%] h-[50vh] md:h-full bg-[var(--bg-secondary)] flex items-center px-8 md:px-16 lg:px-24">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9] }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-[var(--accent-green)] leading-[1.1] mb-6 tracking-tight">
              Shoes That Last.<br />
              <span className="italic">Steps That Matter.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.45, 0.32, 0.9] }}
            className="text-lg md:text-xl text-[var(--text-primary)]/80 mb-10 leading-relaxed"
          >
            Handcrafted from natural and recycled materials. Designed to be worn for decades, not discarded in seasons.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.21, 0.45, 0.32, 0.9] }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <Link 
              to="/shop"
              className="btn-primary px-8 py-4 rounded-sm font-medium active:scale-[0.98]"
            >
              Shop New Arrivals
            </Link>
            <Link 
              to="/our-story"
              className="flex items-center gap-2 text-[var(--accent-green)] font-medium group relative"
            >
              Discover Our Story
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <div className="absolute -bottom-1 left-0 w-full h-px bg-[var(--accent-green)] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 flex flex-wrap gap-x-8 gap-y-4"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-primary)]/60">
              <span className="text-[var(--accent-green)]">🌱</span> Carbon Neutral Shipping
            </div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-primary)]/60">
              <span className="text-[var(--accent-green)]">♻️</span> Recycled Materials
            </div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-primary)]/60">
              <span className="text-[var(--accent-green)]">🔄</span> Free Returns
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
