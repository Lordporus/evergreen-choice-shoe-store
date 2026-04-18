import { useState, useEffect } from 'react';
import { ShieldCheck, ChevronRight, Lock, Leaf, ArrowLeft, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import React from 'react';
import PexelsImage from '../components/PexelsImage';

import { useCart } from '../store/cartStore';

export default function Checkout() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const { items, subtotal, shipping, total, discount, dispatch: cartDispatch } = useCart();

  useEffect(() => {
    if (items.length === 0) {
      navigate('/cart', { replace: true });
    }
  }, [items, navigate]);

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'United Kingdom'
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    } else {
      // Finalize order
      cartDispatch({ type: 'CLEAR_CART' });
      navigate('/order-confirmation');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex flex-col lg:flex-row">
      {/* Left: Checkout Form */}
      <div className="flex-1 px-6 py-12 md:px-12 lg:px-24 max-w-4xl mx-auto w-full">
        <div className="flex items-center justify-between mb-12">
          <Link to="/cart" className="flex items-center gap-2 text-sm font-medium text-charcoal/40 hover:text-[var(--accent-green)] transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Cart
          </Link>
          <Link to="/" className="flex items-center gap-2 group">
            <Leaf className="text-[var(--accent-green)] w-5 h-5" />
            <span className="text-xl font-serif font-bold text-[var(--accent-green)]">Evergreen Choice</span>
          </Link>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-12">
          {[
            { n: 1, label: 'Contact' },
            { n: 2, label: 'Shipping' },
            { n: 3, label: 'Payment' }
          ].map((s) => (
            <div key={s.n} className="flex items-center gap-4 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                step >= s.n ? 'bg-[var(--accent-green)] text-white' : 'bg-charcoal/5 text-charcoal/30'
              }`}>
                {step > s.n ? <CheckCircle className="w-4 h-4" /> : s.n}
              </div>
              <span className={`text-xs font-mono uppercase tracking-widest hidden sm:block ${
                step >= s.n ? 'text-charcoal' : 'text-charcoal/30'
              }`}>{s.label}</span>
              {s.n < 3 && <div className="flex-1 h-px bg-charcoal/10" />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.form
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onSubmit={handleNext}
            className="space-y-10"
          >
            {step === 1 && (
              <div className="space-y-8">
                <h2 className="text-3xl font-serif">Contact Information</h2>
                <div className="space-y-4">
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full px-4 py-4 border border-charcoal/10 rounded-sm focus:border-[var(--accent-green)] outline-none"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="newsletter" className="w-4 h-4 accent-[var(--accent-green)]" />
                    <label htmlFor="newsletter" className="text-sm text-charcoal/60">Email me with sustainable news and offers</label>
                  </div>
                </div>

                <h2 className="text-3xl font-serif pt-8">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="First Name"
                    className="w-full px-4 py-4 border border-charcoal/10 rounded-sm focus:border-[var(--accent-green)] outline-none"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Last Name"
                    className="w-full px-4 py-4 border border-charcoal/10 rounded-sm focus:border-[var(--accent-green)] outline-none"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Address"
                    className="w-full px-4 py-4 border border-charcoal/10 rounded-sm focus:border-[var(--accent-green)] outline-none md:col-span-2"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                  <input
                    type="text"
                    required
                    placeholder="City"
                    className="w-full px-4 py-4 border border-charcoal/10 rounded-sm focus:border-[var(--accent-green)] outline-none"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Postal Code"
                    className="w-full px-4 py-4 border border-charcoal/10 rounded-sm focus:border-[var(--accent-green)] outline-none"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <h2 className="text-3xl font-serif">Shipping Method</h2>
                <div className="space-y-4">
                  <div className="p-6 border-2 border-[var(--accent-green)] bg-[var(--accent-green)]/5 rounded-sm flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="w-4 h-4 rounded-full bg-[var(--accent-green)]" />
                      <div>
                        <div className="font-bold">Standard Shipping (Carbon-Neutral)</div>
                        <div className="text-sm text-charcoal/60">3-5 business days</div>
                      </div>
                    </div>
                    <span className="font-bold text-[var(--accent-green)]">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="p-6 border border-charcoal/10 rounded-sm flex justify-between items-center opacity-50 cursor-not-allowed">
                    <div className="flex items-center gap-4">
                      <div className="w-4 h-4 rounded-full border border-charcoal/20" />
                      <div>
                        <div className="font-bold">Express Shipping</div>
                        <div className="text-sm text-charcoal/60">1-2 business days</div>
                      </div>
                    </div>
                    <span className="font-bold">$15.00</span>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <h2 className="text-3xl font-serif">Payment</h2>
                <p className="text-charcoal/60 text-sm">All transactions are secure and encrypted.</p>
                <div className="glass-panel p-8 space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-charcoal/5">
                    <div className="flex items-center gap-3">
                      <Lock className="w-4 h-4 text-[var(--accent-green)]" />
                      <span className="font-bold">Credit Card</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-8 h-5 bg-charcoal/10 rounded-sm" />
                      <div className="w-8 h-5 bg-charcoal/10 rounded-sm" />
                      <div className="w-8 h-5 bg-charcoal/10 rounded-sm" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <input
                      type="text"
                      required
                      placeholder="Card Number"
                      className="w-full px-4 py-4 border border-charcoal/10 rounded-sm focus:border-[var(--accent-green)] outline-none"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        placeholder="Expiration Date (MM/YY)"
                        className="w-full px-4 py-4 border border-charcoal/10 rounded-sm focus:border-[var(--accent-green)] outline-none"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Security Code"
                        className="w-full px-4 py-4 border border-charcoal/10 rounded-sm focus:border-[var(--accent-green)] outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center gap-6 pt-8">
              <button type="submit" className="w-full sm:w-auto btn-primary px-12 py-5 rounded-sm font-bold text-lg flex items-center justify-center gap-3">
                {step === 3 ? 'Place Order' : 'Continue to ' + (step === 1 ? 'Shipping' : 'Payment')}
                <ChevronRight className="w-5 h-5" />
              </button>
              {step > 1 && (
                <button 
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="text-sm font-medium text-charcoal/40 hover:text-charcoal transition-colors"
                >
                  Return to {step === 2 ? 'Contact' : 'Shipping'}
                </button>
              )}
            </div>
          </motion.form>
        </AnimatePresence>

        <div className="mt-24 pt-12 border-t border-charcoal/5 flex flex-wrap gap-x-12 gap-y-6 text-[10px] font-mono uppercase tracking-widest text-charcoal/30">
          <Link to="/support/returns" className="hover:text-charcoal transition-colors">Refund Policy</Link>
          <Link to="/support/faq" className="hover:text-charcoal transition-colors">Shipping Policy</Link>
          <a href="#" className="hover:text-charcoal transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-charcoal transition-colors">Terms of Service</a>
        </div>
      </div>

      {/* Right: Order Summary */}
      <div className="w-full lg:w-[450px] bg-[var(--bg-secondary)] px-6 py-12 md:px-12 border-l border-charcoal/5">
        <h2 className="text-2xl font-serif mb-8">Order Summary</h2>
        <div className="space-y-6 mb-10 max-h-[40vh] overflow-y-auto pr-2">
          {items.map((item) => (
            <div key={`${item.id}-${item.color}-${item.size}`} className="flex gap-4">
              <div className="w-20 h-24 rounded-lg overflow-hidden shrink-0">
                <PexelsImage query={item.imageQuery} orientation="portrait" alt={item.name} className="w-full h-full" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-serif text-lg">{item.name}</h4>
                  <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <p className="text-xs text-charcoal/40 font-mono uppercase tracking-widest mt-1">
                  {item.color} · Size {item.size} · Qty {item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4 pt-8 border-t border-charcoal/10">
          <div className="flex justify-between text-sm">
            <span className="text-charcoal/60">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm text-[var(--accent-green)]">
              <span>Discount</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-charcoal/60">Shipping</span>
            {shipping === 0 ? (
              <span className="text-[var(--accent-green)] font-medium">FREE</span>
            ) : (
              <span>${shipping.toFixed(2)}</span>
            )}
          </div>
          <div className="flex justify-between text-xl font-bold pt-4 border-t border-charcoal/10">
            <span>Total</span>
            <div className="text-right">
              <span className="text-xs font-mono text-charcoal/40 mr-2">USD</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 glass-panel flex items-start gap-4">
          <ShieldCheck className="w-6 h-6 text-[var(--accent-green)] shrink-0" />
          <div>
            <h4 className="font-bold text-sm mb-1">Secure & Sustainable</h4>
            <p className="text-xs text-charcoal/60 leading-relaxed">
              Your order is encrypted and carbon-neutral. We offset 100% of the emissions from every delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
