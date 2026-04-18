import { useState } from 'react';
import PexelsImage from '../components/PexelsImage';
import { Gift, Mail, Truck, Check } from 'lucide-react';

export default function GiftCards() {
  const [amount, setAmount] = useState(100);
  const [delivery, setDelivery] = useState('email');

  const amounts = [50, 100, 150, 200];

  return (
    <div className="pt-32 pb-24">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <PexelsImage query="gift wrapped box ribbon minimal" className="w-full h-full opacity-20" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-serif text-[var(--accent-green)] mb-4">The Gift of Choice</h1>
          <p className="text-charcoal/60 max-w-xl mx-auto">Give them the freedom to choose their perfect pair. Our gift cards never expire and are delivered instantly.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Card Preview */}
          <div className="flex justify-center">
            <div className="w-full max-w-md aspect-[1.6/1] glass-panel p-8 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:rotate-12 transition-transform duration-1000">
                <Gift className="w-48 h-48" />
              </div>
              <div className="flex justify-between items-start relative z-10">
                <div className="text-2xl font-serif font-bold text-[var(--accent-green)]">Evergreen Choice</div>
                <div className="text-3xl font-serif">${amount}</div>
              </div>
              <div className="relative z-10">
                <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-charcoal/40 mb-2">Gift Card</div>
                <div className="text-sm font-mono tracking-widest">XXXX XXXX XXXX XXXX</div>
              </div>
            </div>
          </div>

          {/* Right: Options */}
          <div className="space-y-10">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-6">Select Amount</h3>
              <div className="grid grid-cols-4 gap-4">
                {amounts.map((a) => (
                  <button
                    key={a}
                    onClick={() => setAmount(a)}
                    className={`py-4 text-lg font-serif border rounded-sm transition-all ${
                      amount === a 
                        ? 'bg-[var(--accent-green)] text-white border-[var(--accent-green)]' 
                        : 'border-charcoal/10 hover:border-[var(--accent-green)]'
                    }`}
                  >
                    ${a}
                  </button>
                ))}
              </div>
              <div className="mt-4 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40">$</span>
                <input
                  type="number"
                  placeholder="Custom Amount"
                  className="w-full pl-8 pr-4 py-4 border border-charcoal/10 rounded-sm focus:border-[var(--accent-green)] outline-none"
                  onChange={(e) => setAmount(Number(e.target.value))}
                />
              </div>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-6">Delivery Method</h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setDelivery('email')}
                  className={`p-6 border rounded-sm transition-all text-left flex items-start gap-4 ${
                    delivery === 'email' ? 'border-[var(--accent-green)] bg-[var(--accent-green)]/5' : 'border-charcoal/10'
                  }`}
                >
                  <Mail className={`w-5 h-5 ${delivery === 'email' ? 'text-[var(--accent-green)]' : 'text-charcoal/40'}`} />
                  <div>
                    <div className="font-bold mb-1">Email</div>
                    <div className="text-xs text-charcoal/60">Delivered instantly to their inbox.</div>
                  </div>
                </button>
                <button
                  onClick={() => setDelivery('physical')}
                  className={`p-6 border rounded-sm transition-all text-left flex items-start gap-4 ${
                    delivery === 'physical' ? 'border-[var(--accent-green)] bg-[var(--accent-green)]/5' : 'border-charcoal/10'
                  }`}
                >
                  <Truck className={`w-5 h-5 ${delivery === 'physical' ? 'text-[var(--accent-green)]' : 'text-charcoal/40'}`} />
                  <div>
                    <div className="font-bold mb-1">Physical</div>
                    <div className="text-xs text-charcoal/60">Shipped in a recycled gift box.</div>
                  </div>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <button className="w-full btn-primary py-5 rounded-sm font-bold text-lg">
                Add to Cart
              </button>
              <div className="flex items-center justify-center gap-2 text-xs text-charcoal/40">
                <Check className="w-3 h-3" /> No expiration date · <Check className="w-3 h-3" /> Redeemable online only
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
