import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import PexelsImage from '../components/PexelsImage';
import { ArrowRight, Leaf, Recycle, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Sustainability() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Act 1: The Problem
  const problemOpacity = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const problemScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

  // Act 2: Our Answer
  const answerOpacity = useTransform(scrollYProgress, [0.2, 0.3, 0.5, 0.6], [0, 1, 1, 0]);
  const answerY = useTransform(scrollYProgress, [0.2, 0.3], [100, 0]);

  // Act 3: The Numbers
  const numbersOpacity = useTransform(scrollYProgress, [0.6, 0.7, 0.9], [0, 1, 0]);

  // Act 4: The Pledge
  const pledgeOpacity = useTransform(scrollYProgress, [0.9, 0.95], [0, 1]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[var(--bg-primary)]">
      {/* Act 1: The Problem */}
      <motion.section 
        style={{ opacity: problemOpacity, scale: problemScale }}
        className="sticky top-0 h-screen w-full flex items-center justify-center bg-charcoal overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <PexelsImage 
            query="ocean plastic pollution dark"
            orientation="landscape"
            className="w-full h-full opacity-40"
          />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-white text-lg font-mono uppercase tracking-[0.3em] mb-6"
          >
            The Crisis
          </motion.h2>
          <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 max-w-4xl mx-auto leading-tight">
            Every year, <span className="text-[var(--accent-sienna)]">300 million</span> pairs of shoes end up in landfill.
          </h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            The footwear industry is one of the world's largest polluters. We're here to change that.
          </p>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-12 text-white/40"
          >
            <ArrowRight className="w-8 h-8 rotate-90 mx-auto" />
          </motion.div>
        </div>
      </motion.section>

      {/* Act 2: Our Answer */}
      <motion.section 
        style={{ opacity: answerOpacity, y: answerY }}
        className="sticky top-0 h-screen w-full flex items-center justify-center bg-[var(--accent-green)] overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <PexelsImage 
            query="green forest sunlight nature"
            orientation="landscape"
            className="w-full h-full opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-[var(--bg-secondary)] text-lg font-mono uppercase tracking-[0.3em] mb-6">Our Answer</h2>
            <h3 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-tight">
              What if shoes worked <span className="italic">with</span> nature, not against it?
            </h3>
            <p className="text-[var(--bg-secondary)]/80 text-xl leading-relaxed">
              We've spent years sourcing materials that are either fully biodegradable or infinitely recyclable. Our goal is a circular lifecycle for every pair.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {[
              { icon: <Leaf />, title: 'Cork', desc: 'Harvested without cutting trees. Naturally antimicrobial.' },
              { icon: <Recycle />, title: 'Recycled PET', desc: 'Each pair uses 8 plastic bottles diverted from oceans.' },
              { icon: <Globe />, title: 'Bio-Based Nylon', desc: 'Performance materials derived from castor beans.' }
            ].map((item, i) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                className="glass-panel p-6 flex items-start gap-6"
              >
                <div className="p-3 bg-white/10 rounded-lg text-white">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-1">{item.title}</h4>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Act 3: The Numbers */}
      <motion.section 
        style={{ opacity: numbersOpacity }}
        className="sticky top-0 h-screen w-full flex items-center justify-center bg-[var(--bg-primary)]"
      >
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="text-center mb-20">
            <h2 className="text-[var(--accent-green)] text-lg font-mono uppercase tracking-[0.3em] mb-4">The Impact</h2>
            <h3 className="text-4xl md:text-6xl font-serif text-[var(--text-primary)]">Measurable Change</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { label: 'Carbon Saved', value: '42%', desc: 'Compared to industry standard sneakers.' },
              { label: 'Water Conserved', value: '1.2M', desc: 'Gallons of water saved in production annually.' },
              { label: 'Waste Diverted', value: '150T', desc: 'Tons of plastic diverted from landfills since 2022.' }
            ].map((stat, i) => (
              <div key={stat.label} className="text-center">
                <div className="text-6xl md:text-7xl font-serif text-[var(--accent-green)] mb-4">{stat.value}</div>
                <div className="text-sm font-mono uppercase tracking-widest text-[var(--text-primary)]/40 mb-4">{stat.label}</div>
                <p className="text-[var(--text-primary)]/60">{stat.desc}</p>
                <div className="mt-6 h-1 w-full bg-charcoal/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 1.5, delay: i * 0.2 }}
                    className="h-full bg-[var(--accent-green)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Act 4: The Pledge */}
      <motion.section 
        style={{ opacity: pledgeOpacity }}
        className="sticky top-0 h-screen w-full flex items-center justify-center bg-charcoal overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <PexelsImage 
            query="hands planting tree earth soil nature"
            orientation="landscape"
            className="w-full h-full opacity-40"
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h2 className="text-white text-lg font-mono uppercase tracking-[0.3em] mb-8">The Pledge</h2>
          <blockquote className="text-4xl md:text-6xl font-serif text-white mb-12 leading-tight">
            "We will be fully regenerative by 2028. That's not a goal. That's a promise."
          </blockquote>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="btn-primary px-10 py-5 rounded-sm text-lg">
              Download Impact Report (PDF)
            </button>
            <Link to="/shop" className="text-white font-medium flex items-center gap-2 hover:text-[var(--accent-green)] transition-colors">
              Shop Consciously <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
