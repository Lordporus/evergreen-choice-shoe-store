import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';

const stats = [
  { label: 'Trees Planted', value: 140000, suffix: '+' },
  { label: 'Happy Customers', value: 85000, suffix: '+' },
  { label: 'Recycled Packaging', value: 100, suffix: '%' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function TrustBar() {
  return (
    <section className="bg-[var(--accent-green)] py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex flex-col gap-2"
          >
            <div className="text-4xl md:text-5xl font-serif text-[var(--bg-secondary)]">
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--bg-secondary)]/60">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
