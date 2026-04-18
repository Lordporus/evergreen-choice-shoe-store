import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import PexelsImage from './PexelsImage';

export default function BrandStory() {
  return (
    <section className="py-24 px-6 md:px-12 bg-soft-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Image Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] md:aspect-auto md:h-[600px] overflow-hidden rounded-sm"
        >
          <PexelsImage 
            query="sustainable shoemaking craft" 
            id="brand-story"
            orientation="portrait" 
            className="absolute inset-0 w-full h-full"
            alt="Sustainable shoemaking process"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-forest/20 to-sienna/10 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-charcoal/5" />
        </motion.div>

        {/* Text Column */}
        <div className="relative">
          <div className="hidden md:block absolute -left-8 top-0 bottom-0 w-px bg-charcoal/10" />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-forest mb-8 leading-tight">
              Made to Last.<br />
              Made to Matter.
            </h2>
            <p className="text-lg text-charcoal/80 mb-8 leading-relaxed">
              Every pair of Evergreen Choice shoes begins with a simple question: will this still be beautiful in ten years? We source only natural and recycled materials, partner with certified ethical workshops, and design styles that outlive trends.
            </p>
            <p className="text-charcoal/70 mb-10 leading-relaxed">
              Our commitment goes beyond the product. We're building a circular future where fashion restores the planet instead of depleting it. From our carbon-neutral shipping to our repair-first philosophy, every step we take is intentional.
            </p>
            <button className="flex items-center gap-2 text-sienna font-medium group text-lg">
              Read Our Full Story
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
