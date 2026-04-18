import { useState } from 'react';
import PexelsImage from '../../components/PexelsImage';
import { Package, Truck, RefreshCcw, CheckCircle } from 'lucide-react';
import React from 'react';

export default function Returns() {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <PexelsImage query="cardboard box packaging return eco" className="w-full h-full opacity-20" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-serif text-[var(--accent-green)] mb-4">Returns & Exchanges</h1>
          <p className="text-charcoal/60 max-w-xl mx-auto">Not quite right? No problem. We offer free returns and exchanges within 30 days of delivery.</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          {[
            { icon: <Package />, title: 'Request', desc: 'Enter your order details below to start your return request.' },
            { icon: <Truck />, title: 'Pack & Ship', desc: 'Print your pre-paid label and drop it off at any local post office.' },
            { icon: <RefreshCcw />, title: 'Refund', desc: 'Once received, we will process your refund or exchange within 5 days.' }
          ].map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-[var(--accent-green)]/10 text-[var(--accent-green)] rounded-full flex items-center justify-center mx-auto mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl font-serif mb-2">{step.title}</h3>
              <p className="text-sm text-charcoal/60 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-xl mx-auto glass-panel p-10">
          {!isSubmitted ? (
            <>
              <h2 className="text-2xl font-serif mb-8 text-center">Start Your Return</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-2">Order Number</label>
                  <input
                    type="text"
                    required
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="e.g. EC-12345"
                    className="w-full px-4 py-3 rounded-sm border border-charcoal/10 focus:border-[var(--accent-green)] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah@example.com"
                    className="w-full px-4 py-3 rounded-sm border border-charcoal/10 focus:border-[var(--accent-green)] outline-none"
                  />
                </div>
                <button type="submit" className="w-full btn-primary py-4 rounded-sm font-bold">
                  Find My Order
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-8">
              <CheckCircle className="w-16 h-16 text-[var(--accent-green)] mx-auto mb-6" />
              <h2 className="text-2xl font-serif mb-4">Request Received</h2>
              <p className="text-charcoal/60 mb-8">We've found your order. A pre-paid return label has been sent to <strong>{email}</strong>.</p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-[var(--accent-green)] font-medium underline"
              >
                Start another return
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
