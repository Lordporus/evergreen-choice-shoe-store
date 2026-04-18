import { useState, useRef, useEffect, useCallback } from 'react';
import { Heart, ShoppingCart, Minus, Plus, Star, Truck, RotateCcw, ShieldCheck, Leaf, ChevronRight, ChevronDown, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React from 'react';
import PexelsImage from '../components/PexelsImage';
import ProductVideo from '../components/ProductVideo';
import ShoeViewer from '../components/ShoeViewer';
import FeedbackWidget from '../components/FeedbackWidget';
import { Link, useParams, useNavigate, Navigate } from 'react-router-dom';
import { useCart } from '../store/cartStore';
import { useWishlist } from '../store/wishlistStore';
import { useAnalytics } from '../hooks/useAnalytics';
import NotFound from './NotFound';

const products = [
  { 
    id: 1, 
    name: 'The Meadow Sneaker', 
    price: 189, 
    materials: 'CORK · RECYCLED PET', 
    query: 'white sneakers minimalist clean background', 
    badge: 'NEW',
    description: "Our signature sneaker, reimagined for the modern explorer. Handcrafted from sustainably harvested cork and recycled ocean plastic, the Meadow Sneaker offers unparalleled comfort with a carbon footprint that's 42% lower than the industry average.",
    features: [
      "Water-resistant recycled PET upper",
      "Anatomical cork insole for all-day support",
      "Slip-resistant bio-based rubber outsole",
      "Machine washable (cold cycle)",
      "100% Vegan & Carbon Neutral"
    ]
  },
  { 
    id: 2, 
    name: 'The Terra Boot', 
    price: 245, 
    materials: 'VEGAN LEATHER · CORK', 
    query: 'brown leather boots autumn leaves', 
    badge: 'BESTSELLER',
    description: "Built for the rugged path and the urban jungle alike. Our Terra Boot uses premium vegan leather and a recycled cork midsole for ultimate durability and comfort.",
    features: [
      "Premium vegan leather upper",
      "Reinforced cork midsole",
      "High-traction rubber outsole",
      "Water-resistant construction",
      "Handcrafted in Portugal"
    ]
  },
  { 
    id: 3, 
    name: 'The Drift Loafer', 
    price: 165, 
    materials: 'ORGANIC COTTON · RECYCLED PET', 
    query: 'suede loafers flat lay wooden floor', 
    badge: '',
    description: "Effortless style meets sustainable innovation. The Drift Loafer is your perfect companion for casual days and sophisticated evenings.",
    features: [
      "Breathable organic cotton upper",
      "Recycled PET lining",
      "Lightweight flexible sole",
      "Easy slip-on design",
      "Carbon neutral shipping"
    ]
  },
  { 
    id: 4, 
    name: 'The Alpine Runner', 
    price: 195, 
    materials: 'MERINO WOOL · RUBBER', 
    query: 'performance running shoes minimalist', 
    badge: '',
    description: "Performance that doesn't cost the earth. The Alpine Runner uses temperature-regulating merino wool for a perfect fit in any climate.",
    features: [
      "ZQ-certified merino wool",
      "Responsive bio-foam midsole",
      "Natural rubber grip",
      "Odor-resistant & breathable",
      "Machine washable"
    ]
  },
  { 
    id: 5, 
    name: 'The Shore Sandal', 
    price: 110, 
    materials: 'RECYCLED PET · ALGAE', 
    query: 'natural cork sandals summer beach', 
    badge: 'SALE', 
    oldPrice: 140,
    description: "Summer steps with a positive impact. Our Shore Sandal features Bloom algae foam, helping to clean freshwater ecosystems with every pair.",
    features: [
      "Bloom algae-blend foam",
      "Recycled PET straps",
      "Contoured cork footbed",
      "Water-friendly materials",
      "Lightweight & packable"
    ]
  },
  { 
    id: 6, 
    name: 'The Urban Oxford', 
    price: 210, 
    materials: 'VEGAN LEATHER · CORK', 
    query: 'minimalist dress shoes urban', 
    badge: '',
    description: "A classic silhouette for the modern professional. The Urban Oxford proves that formal wear can be ethical and exceptionally comfortable.",
    features: [
      "Polished vegan leather",
      "Shock-absorbing cork layer",
      "Durable synthetic outsole",
      "Refined minimalist design",
      "Ethically manufactured"
    ]
  },
  { 
    id: 7, 
    name: 'The Forest Hiker', 
    price: 280, 
    materials: 'WATERPROOF MESH · RUBBER', 
    query: 'hiking boots forest trail green nature', 
    badge: 'NEW',
    description: "Conquer any terrain with confidence. The Forest Hiker is fully waterproof and built to withstand the most demanding trails.",
    features: [
      "Recycled waterproof membrane",
      "Heavy-duty rubber lugs",
      "Padded cork collar",
      "Gusseted tongue",
      "Superior ankle support"
    ]
  },
  { 
    id: 8, 
    name: 'The Canvas Classic', 
    price: 120, 
    materials: 'DEADSTOCK CANVAS', 
    query: 'canvas sneakers minimalist', 
    badge: '',
    description: "Timeless design, zero waste. We use deadstock canvas that would otherwise go to landfill to create this essential everyday sneaker.",
    features: [
      "Upcycled deadstock canvas",
      "Natural rubber foxing",
      "Recycled cotton laces",
      "Simple, versatile look",
      "Limited edition batches"
    ]
  },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dispatch: cartDispatch } = useCart();
  const { isWishlisted, dispatch: wishlistDispatch } = useWishlist();
  const { track } = useAnalytics();

  // ALL hooks MUST be above the early return — React Rules of Hooks
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [sizeError, setSizeError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [cartStatus, setCartStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  // Track timers so we can clean them up on unmount (prevents memory leaks)
  const addTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    return () => {
      clearTimeout(addTimerRef.current);
      clearTimeout(resetTimerRef.current);
    };
  }, []);

  const productData = products.find(p => p.id === Number(id));

  // Fire product_viewed once per mount (after productData is resolved)
  useEffect(() => {
    if (!productData) return;
    track('product_viewed', {
      productId: productData.id,
      name: productData.name,
      price: productData.price,
      badge: productData.badge,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productData?.id]);

  if (!productData) {
    return <Navigate to="/404" replace />;
  }

  const queries = [
    productData.query,
    `${productData.query} lifestyle`,
    `${productData.query} detail`,
    `${productData.query} texture`
  ];

  const colors = [
    { name: 'Cloud White', hex: '#F5F0E8' },
    { name: 'Forest Green', hex: '#2D6A4F' },
    { name: 'Earth Sienna', hex: '#C45C26' },
  ];

  const sizes = ['36', '37', '38', '39', '40', '41', '42'];

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    setCartStatus('loading');

    addTimerRef.current = setTimeout(() => {
      cartDispatch({
        type: 'ADD_ITEM',
        item: {
          id: String(productData.id),
          name: productData.name,
          price: productData.price,
          color: colors[selectedColor].name,
          size: selectedSize,
          quantity,
          imageQuery: productData.query
        }
      });
      track('add_to_cart', {
        productId: productData.id,
        name: productData.name,
        price: productData.price,
        color: colors[selectedColor].name,
        size: selectedSize,
        quantity,
      });
      setCartStatus('success');
      resetTimerRef.current = setTimeout(() => setCartStatus('idle'), 2000);
    }, 800);
  };

  const toggleWishlist = () => {
    wishlistDispatch({
      type: 'TOGGLE_WISHLIST',
      item: { id: String(productData.id), name: productData.name, price: productData.price, imageQuery: productData.query }
    });
  };

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Left: Image Gallery */}
        <div className="space-y-6">
          <div className="shoe-stage aspect-square bg-(--bg-secondary) rounded-2xl overflow-hidden relative group">
            <AnimatePresence mode="wait">
              {viewMode === '2d' ? (
                <motion.div 
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full shoe-float"
                >
                  <PexelsImage 
                    query={queries[selectedImage]}
                    id={`${productData.id}-${selectedImage}`}
                    category="fashion"
                    orientation="square"
                    alt={productData.name}
                    className="w-full h-full shoe-img"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="3d"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full"
                >
                  <ShoeViewer className="w-full h-full" />
                </motion.div>
              )}
            </AnimatePresence>
            <div className="shoe-shadow" />
            
            {/* View Mode Toggle */}
            <div className="absolute top-6 right-6 flex gap-2">
              <button 
                onClick={() => setViewMode('2d')}
                className={`px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest transition-all ${
                  viewMode === '2d' ? 'bg-(--accent-green) text-white' : 'bg-white/80 text-charcoal/60 hover:bg-white'
                }`}
              >
                2D
              </button>
              <button 
                onClick={() => setViewMode('3d')}
                className={`px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest transition-all ${
                  viewMode === '3d' ? 'bg-(--accent-green) text-white' : 'bg-white/80 text-charcoal/60 hover:bg-white'
                }`}
              >
                3D
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-4">
            {queries.map((query, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImage === index ? 'border-(--accent-green)' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <PexelsImage 
                  query={query} 
                  id={`${productData.id}-thumb-${index}`}
                  category="fashion"
                  orientation="square" 
                  alt={`${productData.name} view ${index + 1}`} 
                  className="w-full h-full" 
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-(--accent-green) mb-4">
              <Leaf className="w-3 h-3" /> Sustainable Choice
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-(--text-primary) mb-4">{productData.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-(--accent-sienna)">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < 4 ? 'fill-current' : 'fill-none'}`} />
                ))}
                <span className="text-sm font-medium ml-1">4.9</span>
              </div>
              <span className="text-sm text-(--text-primary)/40 underline cursor-pointer">124 Reviews</span>
            </div>
            <div className="text-3xl font-medium text-(--text-primary) mb-8">${productData.price}</div>
            <p className="text-(--text-primary)/70 leading-relaxed mb-8">
              Expertly crafted from {productData.materials.toLowerCase()}, this silhouette combines timeless aesthetics with modern performance. Designed for the conscious explorer who refuses to compromise on style or ethics.
            </p>
          </div>

          {/* Selectors */}
          <div className="space-y-8 mb-10">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-(--text-primary)/40 mb-4">Color: {colors[selectedColor].name}</div>
              <div className="flex gap-4">
                {colors.map((color, index) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(index)}
                    className={`w-10 h-10 rounded-full border-2 transition-all p-1 ${
                      selectedColor === index ? 'border-(--accent-green)' : 'border-transparent'
                    }`}
                  >
                    <div className="w-full h-full rounded-full" style={{ backgroundColor: color.hex }} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <div className="text-xs font-mono uppercase tracking-widest text-(--text-primary)/40">Select Size</div>
                <Link to="/support/sizing" className="text-xs font-mono uppercase tracking-widest text-(--accent-green) underline">Size Guide</Link>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-sm font-medium border rounded-sm transition-all ${
                      selectedSize === size 
                        ? 'bg-(--accent-green) text-white border-(--accent-green)' 
                        : 'bg-transparent border-charcoal/10 hover:border-(--accent-green)'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <div className="flex items-center border border-charcoal/10 rounded-sm">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-4 hover:text-(--accent-green) transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="p-4 hover:text-(--accent-green) transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button 
              onClick={handleAddToCart}
              disabled={cartStatus !== 'idle'}
              className="flex-1 btn-primary py-4 rounded-sm font-bold flex items-center justify-center gap-3 relative overflow-hidden disabled:opacity-100"
            >
              <AnimatePresence mode="wait">
                {cartStatus === 'idle' && (
                  <motion.div
                    key="idle"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="flex items-center gap-3"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </motion.div>
                )}
                {cartStatus === 'loading' && (
                  <motion.div
                    key="loading"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Adding...
                  </motion.div>
                )}
                {cartStatus === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    className="flex items-center gap-3 text-white"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Added!
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
            <button 
              onClick={toggleWishlist}
              className="p-4 border border-charcoal/10 rounded-sm hover:bg-charcoal/5 transition-colors"
            >
              <Heart className={`w-5 h-5 ${isWishlisted(String(productData.id)) ? 'fill-(--accent-sienna) text-(--accent-sienna)' : ''}`} />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-6 py-8 border-t border-charcoal/5">
            <div className="flex items-center gap-3 text-sm text-(--text-primary)/60">
              <Truck className="w-5 h-5 text-(--accent-green)" />
              Free Carbon-Neutral Shipping
            </div>
            <div className="flex items-center gap-3 text-sm text-(--text-primary)/60">
              <RotateCcw className="w-5 h-5 text-(--accent-green)" />
              30-Day Easy Returns
            </div>
            <div className="flex items-center gap-3 text-sm text-(--text-primary)/60">
              <ShieldCheck className="w-5 h-5 text-(--accent-green)" />
              2-Year Quality Guarantee
            </div>
            <div className="flex items-center gap-3 text-sm text-(--text-primary)/60">
              <Leaf className="w-5 h-5 text-(--accent-green)" />
              100% Recyclable Materials
            </div>
          </div>
        </div>
      </div>

      {/* Tabs / Details */}
      <div className="border-t border-charcoal/5 pt-16">
        <div className="flex gap-12 mb-12 overflow-x-auto pb-4">
          {['details', 'materials', 'shipping'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-lg font-serif capitalize pb-2 border-b-2 transition-all whitespace-nowrap ${
                activeTab === tab ? 'border-(--accent-green) text-(--accent-green)' : 'border-transparent text-(--text-primary)/40'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="max-w-5xl w-full">
          <AnimatePresence mode="wait">
            {activeTab === 'details' && (
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
                  <div className="aspect-4/3 rounded-xl overflow-hidden bg-charcoal/5">
                    <ProductVideo query={productData.query} id={`${productData.id}-vid`} className="w-full h-full" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif mb-4">Behind the Design</h3>
                    <p className="text-(--text-primary)/70 leading-relaxed mb-6">
                      {productData.description}
                    </p>
                    <ul className="grid grid-cols-1 gap-3">
                      {productData.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-(--text-primary)/70">
                          <div className="w-1.5 h-1.5 rounded-full bg-(--accent-green)" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
            {activeTab === 'materials' && (
              <motion.div
                key="materials"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {productData.materials.toLowerCase().includes('cork') && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 glass-panel overflow-hidden p-0 mb-6 border-0">
                    <div className="aspect-video md:aspect-auto h-full">
                      <ProductVideo query="cork oak tree" id="cork-vid" className="w-full h-full" />
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                      <h4 className="text-xl font-serif mb-4">Harvested Cork</h4>
                      <p className="text-sm text-(--text-primary)/70 leading-relaxed">
                        Our cork is harvested from FSC-certified forests in Portugal. The bark is stripped every 9 years without harming the tree, which actually helps the tree absorb 3-5 times more CO2.
                      </p>
                    </div>
                  </div>
                )}
                {productData.materials.toLowerCase().includes('pet') && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 glass-panel overflow-hidden p-0 border-0">
                    <div className="p-8 flex flex-col justify-center order-2 md:order-1">
                      <h4 className="text-xl font-serif mb-4">Ocean Plastic (rPET)</h4>
                      <p className="text-sm text-(--text-primary)/70 leading-relaxed">
                        The upper mesh is woven from yarn made from plastic bottles collected from coastal communities. Each pair diverts approximately 8 bottles from entering our oceans.
                      </p>
                    </div>
                    <div className="aspect-video md:aspect-auto h-full order-1 md:order-2">
                       <ProductVideo query="ocean waves" id="rpet-vid" className="w-full h-full" />
                    </div>
                  </div>
                )}
                {!productData.materials.toLowerCase().includes('cork') && !productData.materials.toLowerCase().includes('pet') && (
                  <div className="glass-panel overflow-hidden p-0 border-0">
                     <div className="aspect-video bg-charcoal/5 h-64">
                       <ProductVideo query="sustainable nature eco" id="eco-vid" className="w-full h-full" />
                     </div>
                     <div className="p-8">
                       <h4 className="text-xl font-serif mb-4">Conscious Materials</h4>
                       <p className="text-sm text-(--text-primary)/70 leading-relaxed">
                          Every material in this silhouette is carefully selected for its minimal environmental impact and maximal durability.
                       </p>
                     </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Feedback — appears after 45 s engagement */}
      <FeedbackWidget context={productData.name} delayMs={45_000} />
    </div>
  );
}
