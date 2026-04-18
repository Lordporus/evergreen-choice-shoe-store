import { useState, useMemo } from 'react';
import { Heart, ShoppingCart, ChevronDown, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import PexelsImage from '../components/PexelsImage';
import { useAnalytics } from '../hooks/useAnalytics';

const products = [
  { id: 1, name: 'The Meadow Sneaker', price: 189, materials: 'CORK · RECYCLED PET', query: 'white sneakers minimalist clean background', badge: 'NEW' },
  { id: 2, name: 'The Terra Boot', price: 245, materials: 'VEGAN LEATHER · CORK', query: 'brown leather boots autumn leaves', badge: 'BESTSELLER' },
  { id: 3, name: 'The Drift Loafer', price: 165, materials: 'ORGANIC COTTON · RECYCLED PET', query: 'suede loafers flat lay wooden floor', badge: '' },
  { id: 4, name: 'The Alpine Runner', price: 195, materials: 'MERINO WOOL · RUBBER', query: 'performance running shoes minimalist', badge: '' },
  { id: 5, name: 'The Shore Sandal', price: 110, materials: 'RECYCLED PET · ALGAE', query: 'natural cork sandals summer beach', badge: 'SALE', oldPrice: 140 },
  { id: 6, name: 'The Urban Oxford', price: 210, materials: 'VEGAN LEATHER · CORK', query: 'minimalist dress shoes urban', badge: '' },
  { id: 7, name: 'The Forest Hiker', price: 280, materials: 'WATERPROOF MESH · RUBBER', query: 'hiking boots forest trail green nature', badge: 'NEW' },
  { id: 8, name: 'The Canvas Classic', price: 120, materials: 'DEADSTOCK CANVAS', query: 'canvas sneakers minimalist', badge: '' },
];

import { useWishlist } from '../store/wishlistStore';

export default function Shop() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Featured');
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const { isWishlisted, dispatch: wishlistDispatch } = useWishlist();
  const { track } = useAnalytics();

  const applyFilter = (filter: string) => {
    setActiveFilter(filter);
    track('filter_applied', { type: 'category', value: filter });
  };

  const applySort = (option: string) => {
    setSortBy(option);
    track('filter_applied', { type: 'sort', value: option });
  };

  const filters = ['All', 'New Arrivals', 'Best Sellers', 'Under $150', 'Vegan', 'Waterproof'];

  const filteredProducts = useMemo(() => products.filter(product => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'New Arrivals') return product.badge === 'NEW';
    if (activeFilter === 'Best Sellers') return product.badge === 'BESTSELLER';
    if (activeFilter === 'Under $150') return product.price < 150;
    if (activeFilter === 'Vegan') return product.materials.includes('VEGAN') || product.materials.includes('CORK') || product.materials.includes('PET');
    if (activeFilter === 'Waterproof') return product.materials.includes('WATERPROOF');
    return true;
  }).sort((a, b) => {
    if (sortBy === 'Price: Low to High') return a.price - b.price;
    if (sortBy === 'Price: High to Low') return b.price - a.price;
    return 0; // Default Featured
  }), [activeFilter, sortBy]);

  const toggleWishlist = (product: any) => {
    wishlistDispatch({ 
      type: 'TOGGLE_WISHLIST', 
      item: { id: String(product.id), name: product.name, price: product.price, imageQuery: product.query } 
    });
  };

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <nav className="text-[10px] font-mono uppercase tracking-widest text-(--text-primary)/40 mb-8">
        <Link to="/" className="hover:text-(--accent-green)">Home</Link> &gt; Shop &gt; Women's &gt; Sneakers
      </nav>

      {/* Header */}
      <div className="mb-12">
        <h1 className="text-5xl md:text-7xl font-serif text-(--accent-green) mb-4">The Collection</h1>
        <p className="text-(--text-primary)/60 max-w-2xl">Thoughtfully made. Endlessly wearable. Our footwear is designed to be a staple in your wardrobe for years to come.</p>
      </div>

      {/* Filter & Sort Bar */}
      <div className="sticky top-[80px] z-30 bg-(--bg-primary)/80 backdrop-blur-md border-y border-charcoal/5 py-4 mb-12 flex items-center justify-between">
        <div className="hidden md:flex items-center gap-3">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => applyFilter(filter)}
              className={`px-5 py-2 text-xs font-medium rounded-full transition-all ${
                activeFilter === filter 
                  ? 'bg-(--accent-green) text-white' 
                  : 'bg-transparent border border-charcoal/10 hover:border-(--accent-green) text-(--text-primary)'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <button 
          className="md:hidden flex items-center gap-2 text-sm font-medium"
          onClick={() => setIsFilterDrawerOpen(true)}
        >
          <Filter className="w-4 h-4" />
          Filter & Sort
        </button>

        <div className="relative group">
          <div className="flex items-center gap-2 text-sm font-medium cursor-pointer">
            Sort by: <span className="text-(--accent-green)">{sortBy}</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </div>
          <div className="absolute right-0 top-full mt-2 w-48 bg-(--bg-primary) border border-charcoal/5 shadow-xl rounded-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
            {['Featured', 'Price: Low to High', 'Price: High to Low'].map(option => (
              <button 
                key={option}
                onClick={() => applySort(option)}
                className="w-full text-left px-4 py-3 text-xs hover:bg-charcoal/5 transition-colors"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
        {filteredProducts.map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group product-card p-4"
          >
            <div className="aspect-3/4 mb-6 relative overflow-hidden bg-(--bg-secondary) rounded-lg">
              {product.badge && (
                <div className={`absolute top-4 left-4 z-20 text-[10px] font-mono px-2 py-1 tracking-widest ${
                  product.badge === 'SALE' ? 'bg-(--accent-sienna) text-white' : 'bg-(--accent-green) text-white'
                }`}>
                  {product.badge}
                </div>
              )}
              <button 
                onClick={() => toggleWishlist(product)}
                className="absolute top-4 right-4 z-20 p-2 glass-panel hover:bg-white transition-colors"
              >
                <Heart 
                  className={`w-4 h-4 transition-colors ${isWishlisted(String(product.id)) ? 'fill-(--accent-sienna) text-(--accent-sienna)' : 'text-(--text-primary)'}`} 
                />
              </button>
              
              <Link to={`/product/${product.id}`}>
                <PexelsImage 
                  query={product.query}
                  orientation="portrait"
                  alt={product.name}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-700"
                />
              </Link>

              <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                <Link to={`/product/${product.id}`} className="w-full btn-primary py-3 font-medium flex items-center justify-center gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  View Details
                </Link>
              </div>
            </div>

            <div className="flex justify-between items-start px-2">
              <div>
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-xl font-serif mb-1 group-hover:text-(--accent-green) transition-colors">{product.name}</h3>
                </Link>
                <div className="text-[10px] font-mono text-(--text-primary)/40 tracking-widest mb-3">
                  {product.materials}
                </div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-forest border border-charcoal/10 cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-sienna border border-charcoal/10 cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-[#F5F0E8] border border-charcoal/10 cursor-pointer" />
                </div>
              </div>
              <div className="text-lg font-medium text-(--text-primary)">
                {product.oldPrice && (
                  <span className="text-sm text-(--text-primary)/40 line-through mr-2">${product.oldPrice}</span>
                )}
                <span className={product.oldPrice ? 'text-(--accent-sienna)' : ''}>${product.price}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-24 flex justify-center">
        <button className="px-16 py-5 border border-(--accent-green) text-(--accent-green) font-medium hover:bg-(--accent-green) hover:text-white transition-all active:scale-[0.98]">
          Load More Styles
        </button>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterDrawerOpen(false)}
              className="fixed inset-0 bg-charcoal/20 backdrop-blur-sm z-60"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-(--bg-primary) z-70 p-8 rounded-t-3xl shadow-2xl max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-serif">Filter & Sort</h2>
                <button onClick={() => setIsFilterDrawerOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-(--text-primary)/40 mb-4">Categories</h3>
                  <div className="flex flex-wrap gap-3">
                    {filters.map(filter => (
                      <button
                        key={filter}
                        onClick={() => { applyFilter(filter); setIsFilterDrawerOpen(false); }}
                        className={`px-4 py-2 text-xs font-medium rounded-full border transition-all ${
                          activeFilter === filter ? 'bg-(--accent-green) text-white border-(--accent-green)' : 'border-charcoal/10'
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-(--text-primary)/40 mb-4">Sort By</h3>
                  <div className="space-y-4">
                    {['Featured', 'Price: Low to High', 'Price: High to Low', 'Best Rated', 'Newest'].map(option => (
                      <div key={option} className="flex items-center justify-between text-lg font-serif cursor-pointer hover:text-(--accent-green)">
                        {option}
                        <div className="w-4 h-4 rounded-full border border-charcoal/20" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                className="w-full btn-primary py-4 mt-12 font-bold"
                onClick={() => setIsFilterDrawerOpen(false)}
              >
                Apply Filters
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

