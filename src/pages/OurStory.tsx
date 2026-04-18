import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import PexelsImage from '../components/PexelsImage';
import { ArrowRight, Heart, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Team from '../components/Team';

export default function OurStory() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="bg-[var(--bg-primary)]">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <PexelsImage query="shoe craftsmanship leather workshop artisan handmade" className="w-full h-full opacity-40" />
          <div className="absolute inset-0 bg-charcoal/20" />
        </motion.div>
        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-serif text-[var(--accent-green)] mb-6 leading-tight"
          >
            Made by Hand.<br />
            <span className="italic">Made to Last.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-charcoal/60 max-w-2xl mx-auto text-left md:text-center"
          >
            The story of Evergreen Choice began with a simple question: Why do we accept footwear that's designed to be discarded?
          </motion.p>
        </div>
      </section>

      {/* Founding Story */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif text-[var(--accent-green)] leading-tight">A Journey from Waste to Worth</h2>
            <p className="text-lg text-charcoal/60 leading-relaxed">
              In 2022, our founder Sarah Jenkins was hiking through the coastal trails of Bristol when she noticed something heartbreaking: the sheer amount of discarded footwear washed up on the shores. 
            </p>
            <p className="text-lg text-charcoal/60 leading-relaxed">
              Most modern shoes are made from a complex mix of plastics and glues that make them impossible to recycle. Sarah decided to build a different kind of shoe company—one that uses the wisdom of natural materials and the power of circular design.
            </p>
            <div className="flex gap-8 pt-6">
              <div className="text-center">
                <div className="text-4xl font-serif text-[var(--accent-green)] mb-1">2022</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">Founded</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-serif text-[var(--accent-green)] mb-1">140k+</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">Trees Planted</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-serif text-[var(--accent-green)] mb-1">B Corp</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">Certified</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <PexelsImage query="woman walking city stylish shoes outfit" orientation="portrait" className="w-full h-full" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 glass-panel p-8 hidden md:block">
              <h4 className="font-serif text-xl mb-4">"We don't just make shoes; we make promises to the planet."</h4>
              <p className="text-xs font-mono uppercase tracking-widest text-charcoal/40">— Sarah Jenkins</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[var(--bg-secondary)] py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif text-[var(--accent-green)] mb-4">Our Core Values</h2>
            <p className="text-charcoal/60 max-w-xl mx-auto">These three pillars guide every decision we make, from the first sketch to the final stitch.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Heart />, title: 'Radical Transparency', desc: 'We know every hand that touches our shoes. From the cork forests of Portugal to our studio in Bristol.' },
              { icon: <Shield />, title: 'Longevity First', desc: 'We design for decades, not seasons. If your shoes wear out, we offer a lifetime repair service.' },
              { icon: <Zap />, title: 'Regenerative Innovation', desc: 'We don\'t just aim for "less bad." We aim to leave the environment better than we found it.' }
            ].map((value, i) => (
              <motion.div 
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-panel p-10 text-center"
              >
                <div className="w-16 h-16 bg-[var(--accent-green)]/10 text-[var(--accent-green)] rounded-full flex items-center justify-center mx-auto mb-8">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4">{value.title}</h3>
                <p className="text-charcoal/60 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <Team />

      {/* Timeline */}
      <section className="py-32 px-6 md:px-12 max-w-4xl mx-auto">
        <h2 className="text-4xl font-serif text-center mb-20">Our Journey</h2>
        <div className="space-y-20 relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-charcoal/10 -translate-x-1/2 hidden md:block" />
          {[
            { year: '2022', title: 'The First Prototype', desc: 'After 42 iterations, the Meadow Sneaker is born in a small garage in Bristol.' },
            { year: '2023', title: 'B Corp Certification', desc: 'We officially become a B Corp, cementing our commitment to social and environmental impact.' },
            { year: '2024', title: 'The Soles Back Program', desc: 'We launch our circularity initiative, ensuring no Evergreen Choice shoe ever hits a landfill.' },
            { year: '2025', title: 'Global Expansion', desc: 'Opening our first flagship studios in London, New York, and Tokyo.' }
          ].map((item, i) => (
            <motion.div 
              key={item.year}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-20 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className="flex-1 text-center md:text-right">
                {i % 2 === 0 ? (
                  <>
                    <div className="text-5xl font-serif text-[var(--accent-green)] mb-2">{item.year}</div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-charcoal/60 leading-relaxed">{item.desc}</p>
                  </>
                ) : (
                  <div className="md:text-left">
                    <div className="text-5xl font-serif text-[var(--accent-green)] mb-2">{item.year}</div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-charcoal/60 leading-relaxed">{item.desc}</p>
                  </div>
                )}
              </div>
              <div className="w-4 h-4 rounded-full bg-[var(--accent-green)] relative z-10 hidden md:block">
                <div className="absolute inset-0 rounded-full bg-[var(--accent-green)] animate-ping opacity-20" />
              </div>
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-serif text-[var(--accent-green)] mb-8">Join the Movement</h2>
        <p className="text-charcoal/60 text-xl max-w-2xl mx-auto mb-12">Every step counts. Start your journey towards a more sustainable future today.</p>
        <Link to="/shop" className="btn-primary px-12 py-5 rounded-sm font-bold text-lg inline-flex items-center gap-3">
          Shop the Collection <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </div>
  );
}
