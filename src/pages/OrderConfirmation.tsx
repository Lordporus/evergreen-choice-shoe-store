import { CheckCircle, ArrowRight, Package, Truck, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import PexelsImage from '../components/PexelsImage';
import { motion } from 'motion/react';

export default function OrderConfirmation() {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 12, stiffness: 200 }}
          className="w-20 h-20 bg-[var(--accent-green)] text-white rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle className="w-10 h-10" />
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-serif text-[var(--accent-green)] mb-4">Thank you, Sarah!</h1>
        <p className="text-charcoal/60 text-lg">Your order <span className="font-mono text-charcoal">#EC-12345</span> has been placed successfully.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Summary */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-panel p-8">
            <h2 className="text-2xl font-serif mb-8">What's Next?</h2>
            <div className="space-y-10 relative">
              <div className="absolute left-[19px] top-0 bottom-0 w-px bg-charcoal/10 z-0" />
              {[
                { icon: <CheckCircle className="w-5 h-5" />, title: 'Order Confirmed', desc: 'We\'ve received your order and are preparing it for shipment.', active: true },
                { icon: <Package className="w-5 h-5" />, title: 'Being Packed', desc: 'Our team is carefully packing your sustainable footwear.', active: false },
                { icon: <Truck className="w-5 h-5" />, title: 'Shipped', desc: 'You\'ll receive a tracking number as soon as it leaves our studio.', active: false },
                { icon: <Calendar className="w-5 h-5" />, title: 'Delivered', desc: 'Estimated delivery: April 18 - April 20.', active: false }
              ].map((step, i) => (
                <div key={i} className="flex gap-8 relative z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    step.active ? 'bg-[var(--accent-green)] text-white' : 'bg-white border border-charcoal/10 text-charcoal/20'
                  }`}>
                    {step.icon}
                  </div>
                  <div>
                    <h4 className={`font-bold mb-1 ${step.active ? 'text-charcoal' : 'text-charcoal/40'}`}>{step.title}</h4>
                    <p className="text-sm text-charcoal/60 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-8">
            <h2 className="text-2xl font-serif mb-6">Order Details</h2>
            <div className="space-y-6">
              <div className="flex gap-6 pb-6 border-b border-charcoal/5">
                <div className="w-20 h-24 rounded-lg overflow-hidden shrink-0">
                  <PexelsImage query="white sneakers minimalist" orientation="portrait" className="w-full h-full" />
                </div>
                <div className="flex-1">
                  <h4 className="font-serif text-lg">The Meadow Sneaker</h4>
                  <p className="text-xs text-charcoal/40 font-mono uppercase tracking-widest mt-1">Cloud White · Size 38</p>
                  <div className="flex justify-between items-end mt-2">
                    <span className="text-sm text-charcoal/60">Qty: 1</span>
                    <span className="font-medium">$189.00</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-charcoal/60">Subtotal</span>
                  <span>$189.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-charcoal/60">Shipping (Carbon-Neutral)</span>
                  <span className="text-[var(--accent-green)]">FREE</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-4 border-t border-charcoal/5">
                  <span>Total</span>
                  <span>$189.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Info & CTA */}
        <div className="space-y-8">
          <div className="glass-panel p-8">
            <h3 className="text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-6">Shipping Address</h3>
            <p className="text-sm leading-relaxed">
              Sarah Jenkins<br />
              456 Maple Avenue<br />
              London, SE1 7PB<br />
              United Kingdom
            </p>
          </div>
          <div className="glass-panel p-8">
            <h3 className="text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-6">Need Help?</h3>
            <p className="text-sm text-charcoal/60 mb-6 leading-relaxed">
              If you have any questions about your order, please visit our FAQ or contact our support team.
            </p>
            <Link to="/support/faq" className="text-[var(--accent-green)] font-medium underline">Visit Help Center</Link>
          </div>
          <Link to="/shop" className="w-full btn-primary py-4 rounded-sm font-bold flex items-center justify-center gap-2">
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
