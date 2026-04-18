import { motion } from 'motion/react';
import { useState } from 'react';
import React from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setIsError(true);
      setTimeout(() => setIsError(false), 500);
      return;
    }
    alert('Thank you for joining the Evergreen Circle!');
    setEmail('');
  };

  return (
    <section className="bg-forest py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-serif text-ivory mb-4">Join the Evergreen Circle.</h2>
          <p className="text-ivory/80 text-lg mb-10 max-w-2xl mx-auto text-left md:text-center">
            Subscriber-only access to new drops, sustainability reports, and 10% off your first order.
          </p>

          <form 
            onSubmit={handleSubmit}
            className={`flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-6 transition-transform ${isError ? 'animate-shake' : ''}`}
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-ivory/10 border border-ivory/20 px-6 py-4 text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-ivory/60 rounded-sm transition-colors"
            />
            <button 
              type="submit"
              className="bg-ivory text-forest px-8 py-4 font-bold rounded-sm hover:bg-soft-white transition-colors active:scale-[0.98]"
            >
              Join Now
            </button>
          </form>

          <p className="text-ivory/60 text-xs font-sans tracking-wide">
            No spam. Unsubscribe any time. We plant a tree for every new subscriber. 🌳
          </p>
        </motion.div>
      </div>
    </section>
  );
}
