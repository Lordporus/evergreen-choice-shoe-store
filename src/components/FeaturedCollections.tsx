import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import PexelsImage from './PexelsImage';
import { Link } from 'react-router-dom';

const collections = [
  {
    title: "Forest Series",
    query: "hiking boots forest trail green nature",
    link: "/shop",
    description: "Built for the wild, made from the earth."
  },
  {
    title: "Urban Walker",
    query: "sneakers city street urban fashion",
    link: "/shop",
    description: "Minimalist design for maximal impact."
  },
  {
    title: "Coastline Edit",
    query: "sandals ocean beach coastal lifestyle",
    link: "/shop",
    description: "Lightweight steps for sun-soaked days."
  },
  {
    title: "Everyday Staple",
    query: "casual shoes everyday outfit flat lay",
    link: "/shop",
    description: "The only pair you'll ever need."
  }
];

export default function FeaturedCollections() {
  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--accent-green)] mb-4">Curated Collections</h2>
          <p className="text-[var(--text-primary)]/60 text-left">Explore our thoughtfully designed series, each crafted with specific environments and longevity in mind.</p>
        </div>
        <Link to="/shop" className="text-sm font-bold uppercase tracking-widest text-[var(--accent-green)] hover:opacity-70 transition-opacity">
          View All Collections →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {collections.map((collection, index) => (
          <motion.div
            key={collection.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative aspect-[4/3] md:aspect-[16/9] overflow-hidden rounded-sm"
          >
            <PexelsImage 
              query={collection.query}
              id={`collection-${index}`}
              orientation="landscape"
              className="w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
            
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
              <h3 className="text-3xl md:text-4xl font-serif text-white mb-2">{collection.title}</h3>
              <p className="text-white/80 mb-6 max-w-xs transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 text-left">
                {collection.description}
              </p>
              <Link 
                to={collection.link}
                className="flex items-center gap-2 text-white font-medium group/link"
              >
                Explore
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
