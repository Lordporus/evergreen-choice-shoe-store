import { useState } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import PexelsImage from '../../components/PexelsImage';

const faqSections = [
  {
    title: "Ordering & Payment",
    questions: [
      { q: "What payment methods do you accept?", a: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay. We also offer interest-free installments through Klarna." },
      { q: "Can I change or cancel my order?", a: "We process orders quickly, but if you contact us within 1 hour of placing your order, we can usually make changes or cancel it for you." },
      { q: "Do you offer gift wrapping?", a: "Yes! You can select our eco-friendly gift wrapping option at checkout for a small fee. It includes a recycled paper box and a hand-written note." }
    ]
  },
  {
    title: "Shipping & Delivery",
    questions: [
      { q: "How much is shipping?", a: "We offer free carbon-neutral shipping on all orders over $150. For orders under $150, a flat rate of $10 applies." },
      { q: "How long will my order take to arrive?", a: "Standard shipping typically takes 3-5 business days. International orders may take 7-14 business days depending on the destination." },
      { q: "Do you ship internationally?", a: "Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by location." }
    ]
  },
  {
    title: "Sustainability",
    questions: [
      { q: "Are your shoes really sustainable?", a: "Yes. We use a combination of regenerative natural materials and recycled waste. Every pair is designed for longevity and is 100% recyclable through our 'Soles Back' program." },
      { q: "What is the 'Soles Back' program?", a: "When your shoes finally reach the end of their life, send them back to us. We'll either repair them for donation or break them down to create new materials. You'll get $20 off your next pair." }
    ]
  }
];

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (q: string) => {
    setOpenItems(prev => prev.includes(q) ? prev.filter(i => i !== q) : [...prev, q]);
  };

  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <PexelsImage query="customer service friendly help desk" className="w-full h-full opacity-20" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-serif text-[var(--accent-green)] mb-6">We're Here to Help</h1>
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 rounded-full border border-charcoal/10 focus:border-[var(--accent-green)] outline-none transition-all shadow-sm"
            />
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6">
        {faqSections.map((section) => (
          <div key={section.title} className="mb-12">
            <h2 className="text-xs font-mono uppercase tracking-[0.3em] text-[var(--text-primary)]/40 mb-6 border-b border-charcoal/5 pb-2">
              {section.title}
            </h2>
            <div className="space-y-4">
              {section.questions
                .filter(item => item.q.toLowerCase().includes(searchQuery.toLowerCase()) || item.a.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((item) => (
                  <div key={item.q} className="glass-panel overflow-hidden">
                    <button
                      onClick={() => toggleItem(item.q)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left hover:text-[var(--accent-green)] transition-colors"
                    >
                      <span className="font-serif text-lg">{item.q}</span>
                      {openItems.includes(item.q) ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                    <AnimatePresence>
                      {openItems.includes(item.q) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-6 pb-6 text-[var(--text-primary)]/60 leading-relaxed"
                        >
                          {item.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
            </div>
          </div>
        ))}

        <div className="mt-20 glass-panel p-12 text-center">
          <h3 className="text-3xl font-serif mb-4">Still have questions?</h3>
          <p className="text-[var(--text-primary)]/60 mb-8">Our team is available Monday through Friday, 9am to 6pm GMT.</p>
          <button className="btn-primary px-10 py-4 rounded-sm">
            Contact Our Team
          </button>
        </div>
      </div>
    </div>
  );
}
