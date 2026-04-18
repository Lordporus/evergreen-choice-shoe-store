import { motion } from 'motion/react';
import PexelsImage from './PexelsImage';
import { Link } from 'react-router-dom';

const articles = [
  {
    title: "The Future of Regenerative Materials",
    category: "Sustainability",
    date: "April 12, 2026",
    query: "sustainable fabric textures natural fibers",
    link: "#"
  },
  {
    title: "Walking 100 Miles in the Meadow Sneaker",
    category: "Performance",
    date: "March 28, 2026",
    query: "hiking boots close up trail",
    link: "#"
  },
  {
    title: "Why We Choose Cork Over Leather",
    category: "Materials",
    date: "March 15, 2026",
    query: "cork bark texture forest",
    link: "#"
  }
];

export default function Journal() {
  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-serif text-[var(--accent-green)] mb-6">The Journal</h2>
        <p className="text-[var(--text-primary)]/60 max-w-2xl mx-auto text-left md:text-center">Stories of conscious living, material innovation, and the people walking the path with us.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {articles.map((article, index) => (
          <motion.div
            key={article.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="aspect-[16/9] overflow-hidden rounded-sm mb-6 bg-[var(--bg-secondary)]">
              <PexelsImage 
                query={article.query}
                id={`journal-${index}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--accent-green)]">{article.category}</span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-primary)]/30">{article.date}</span>
              </div>
              <h3 className="text-2xl font-serif group-hover:text-[var(--accent-green)] transition-colors">{article.title}</h3>
              <Link to={article.link} className="inline-block text-sm font-medium border-b border-charcoal/10 pb-1 hover:border-[var(--accent-green)] transition-colors">Read Article</Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
