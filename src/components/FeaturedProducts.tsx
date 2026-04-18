import { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import PexelsImage from './PexelsImage';

const products = [
  { id: 1, name: 'The Meadow Sneaker', price: 189, materials: 'CORK · RECYCLED PET', query: 'white sneakers minimalist clean background', badge: 'NEW' },
  { id: 2, name: 'The Terra Boot', price: 245, materials: 'VEGAN LEATHER · CORK', query: 'brown leather boots autumn leaves', badge: 'BESTSELLER' },
  { id: 3, name: 'The Drift Loafer', price: 165, materials: 'ORGANIC COTTON · RECYCLED PET', query: 'suede loafers flat lay wooden floor', badge: '' },
  { id: 4, name: 'The Shore Sandal', price: 110, materials: 'RECYCLED PET · ALGAE', query: 'natural cork sandals summer beach', badge: 'SALE' },
];

export default function FeaturedProducts() {
  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (id: number) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-[var(--accent-green)] mb-4">The Essentials</h2>
        <p className="text-[var(--text-primary)]/60 max-w-xl mx-auto">Our most-loved styles, engineered for comfort and built with the planet in mind.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group product-card p-4"
          >
            <div className="aspect-[3/4] mb-6 relative overflow-hidden bg-[var(--bg-secondary)] rounded-lg">
              {product.badge && (
                <div className={`absolute top-4 left-4 z-20 text-[10px] font-mono px-2 py-1 tracking-widest ${
                  product.badge === 'SALE' ? 'bg-[var(--accent-sienna)] text-white' : 'bg-[var(--accent-green)] text-white'
                }`}>
                  {product.badge}
                </div>
              )}
              <button 
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-4 right-4 z-20 p-2 glass-panel hover:bg-white transition-colors"
              >
                <Heart 
                  className={`w-4 h-4 transition-colors ${wishlist.includes(product.id) ? 'fill-[var(--accent-sienna)] text-[var(--accent-sienna)]' : 'text-[var(--text-primary)]'}`} 
                />
              </button>
              
              <Link to={`/product/${product.id}`} className="block w-full h-full">
                <PexelsImage 
                  query={product.query}
                  id={String(product.id)}
                  category="fashion"
                  orientation="portrait"
                  className="w-full h-full group-hover:scale-105 transition-transform duration-700"
                />
              </Link>

              <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                <Link to="/cart" className="w-full btn-primary py-3 font-medium flex items-center justify-center gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  Quick Add
                </Link>
              </div>
            </div>

            <div className="flex justify-between items-start px-2">
              <div>
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-lg font-serif mb-1 group-hover:text-[var(--accent-green)] transition-colors">{product.name}</h3>
                </Link>
                <div className="text-[10px] font-mono text-[var(--text-primary)]/40 tracking-widest">
                  {product.materials}
                </div>
              </div>
              <div className="text-lg font-medium text-[var(--text-primary)]">
                ${product.price}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Link to="/shop" className="btn-primary px-12 py-4 rounded-sm font-medium inline-block">
          Shop All Footwear
        </Link>
      </div>
    </section>
  );
}
