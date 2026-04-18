import { useState } from 'react';
import { Minus, Plus, X, ArrowRight, ShoppingBag, Heart, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import PexelsImage from '../components/PexelsImage';

import { useCart } from '../store/cartStore';
import { useWishlist } from '../store/wishlistStore';

export default function Cart() {
  const { items, subtotal, shipping, total, promoCode, discountPercent, dispatch } = useCart();
  const { dispatch: wishlistDispatch } = useWishlist();
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const updateQuantity = (id: string, color: string, size: string, delta: number) => {
    const item = items.find(i => i.id === id && i.color === color && i.size === size);
    if (item) {
      dispatch({ type: 'UPDATE_QTY', id, color, size, quantity: item.quantity + delta });
    }
  };

  const removeItem = (id: string, color: string, size: string) => {
    dispatch({ type: 'REMOVE_ITEM', id, color, size });
  };

  const handleApplyPromo = () => {
    setPromoError('');
    const code = promoInput.toUpperCase();
    if (code === 'EVERGREEN10') {
      dispatch({ type: 'APPLY_PROMO', code, discount: 10 });
    } else if (code === 'WELCOME15') {
      dispatch({ type: 'APPLY_PROMO', code, discount: 15 });
    } else {
      setPromoError("That code isn't valid.");
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-48 pb-32 px-6 text-center max-w-xl mx-auto">
        <div className="w-24 h-24 bg-[var(--bg-secondary)] rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag className="w-10 h-10 text-charcoal/20" />
        </div>
        <h1 className="text-4xl font-serif mb-4">Your cart is empty</h1>
        <p className="text-charcoal/60 mb-12">It looks like you haven't added any sustainable steps to your cart yet.</p>
        <Link to="/shop" className="btn-primary px-12 py-4 rounded-sm font-bold inline-block">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-serif text-[var(--accent-green)] mb-12">Your Shopping Bag</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={`${item.id}-${item.color}-${item.size}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-panel p-6 md:p-8 flex flex-col md:flex-row gap-8 relative group"
              >
                <button 
                  onClick={() => removeItem(item.id, item.color, item.size)}
                  className="absolute top-4 right-4 p-2 text-charcoal/20 hover:text-[var(--accent-sienna)] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="w-full md:w-32 aspect-[3/4] rounded-lg overflow-hidden shrink-0">
                  <PexelsImage query={item.imageQuery} orientation="portrait" alt={item.name} className="w-full h-full" />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-serif">{item.name}</h3>
                      <span className="text-xl font-medium">${item.price}</span>
                    </div>
                    <div className="text-xs font-mono uppercase tracking-widest text-charcoal/40 space-x-4">
                      <span>Color: {item.color}</span>
                      <span>Size: {item.size}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-8">
                    <div className="flex items-center border border-charcoal/10 rounded-sm">
                      <button 
                        onClick={() => updateQuantity(item.id, item.color, item.size, -1)}
                        className="p-2 hover:text-[var(--accent-green)] transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.color, item.size, 1)}
                        className="p-2 hover:text-[var(--accent-green)] transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button 
                      onClick={() => wishlistDispatch({ type: 'ADD_TO_WISHLIST', item: { id: item.id, name: item.name, price: item.price, imageQuery: item.imageQuery } })}
                      className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-charcoal/40 hover:text-[var(--accent-green)] transition-colors"
                    >
                      <Heart className="w-3 h-3" /> Save to Wishlist
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="pt-8 border-t border-charcoal/5">
            <Link to="/shop" className="text-sm font-bold uppercase tracking-widest text-[var(--accent-green)] flex items-center gap-2 hover:opacity-70 transition-opacity">
              <ArrowRight className="w-4 h-4 rotate-180" /> Continue Shopping
            </Link>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-8">
          <div className="glass-panel p-8 sticky top-32">
            <h2 className="text-2xl font-serif mb-8">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-charcoal/60">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-sm text-[var(--accent-green)]">
                  <span>Discount ({promoCode})</span>
                  <span>-${(subtotal * (discountPercent / 100)).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-charcoal/60">Shipping (Carbon-Neutral)</span>
                {shipping === 0 ? (
                  <span className="text-[var(--accent-green)]">FREE</span>
                ) : (
                  <span>${shipping.toFixed(2)}</span>
                )}
              </div>
              <div className="pt-4 border-t border-charcoal/5 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-2">Promo Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 px-4 py-2 border border-charcoal/10 rounded-sm focus:border-[var(--accent-green)] outline-none text-sm"
                />
                <button 
                  onClick={handleApplyPromo}
                  className="px-4 py-2 border border-charcoal/10 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-charcoal hover:text-white transition-all"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-[var(--accent-sienna)] text-[10px] mt-2 font-mono uppercase tracking-widest">{promoError}</p>}
              {promoCode && !promoError && <p className="text-[var(--accent-green)] text-[10px] mt-2 font-mono uppercase tracking-widest">Code {promoCode} applied!</p>}
            </div>

            <Link to="/checkout" className="w-full btn-primary py-4 rounded-sm font-bold flex items-center justify-center gap-3 mb-6">
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center justify-center gap-2 text-[10px] font-mono uppercase tracking-widest text-charcoal/40">
              <ShieldCheck className="w-3 h-3" /> Secure Checkout Guaranteed
            </div>
          </div>

          <div className="p-6 bg-[var(--bg-secondary)] rounded-lg">
            <h4 className="font-bold text-sm mb-2">The Evergreen Promise</h4>
            <p className="text-xs text-charcoal/60 leading-relaxed">
              Every purchase supports our regenerative projects. We plant 10 trees for every pair of shoes sold.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
