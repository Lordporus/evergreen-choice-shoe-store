import { useState } from 'react';
import PexelsImage from '../../components/PexelsImage';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import React from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Support', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
  };

  return (
    <div className="pt-32 pb-24">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <PexelsImage query="modern office desk plant minimal" className="w-full h-full opacity-20" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-serif text-[var(--accent-green)] mb-4">Get in Touch</h1>
          <p className="text-charcoal/60 max-w-xl mx-auto">Have a question about our materials, your order, or just want to say hello? We'd love to hear from you.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Form */}
          <div className="glass-panel p-10 md:p-16">
            {!isSent ? (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-2">Your Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-sm border border-charcoal/10 focus:border-[var(--accent-green)] outline-none"
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-sm border border-charcoal/10 focus:border-[var(--accent-green)] outline-none"
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-2">Subject</label>
                  <select 
                    className="w-full px-4 py-3 rounded-sm border border-charcoal/10 focus:border-[var(--accent-green)] outline-none bg-white"
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  >
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Sustainability & Materials</option>
                    <option>Press & Media</option>
                    <option>Wholesale</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-2">Message</label>
                  <textarea
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-sm border border-charcoal/10 focus:border-[var(--accent-green)] outline-none resize-none"
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary px-12 py-4 rounded-sm font-bold flex items-center justify-center gap-3">
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            ) : (
              <div className="text-center py-20">
                <h2 className="text-4xl font-serif mb-4 text-[var(--accent-green)]">Message Sent</h2>
                <p className="text-charcoal/60 mb-8">Thank you for reaching out, {formData.name}. We'll get back to you within 24-48 hours.</p>
                <button onClick={() => setIsSent(false)} className="text-[var(--accent-green)] font-medium underline">Send another message</button>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-serif mb-12">Contact Information</h2>
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-[var(--accent-green)]/10 text-[var(--accent-green)] rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Email Us</h4>
                  <p className="text-charcoal/60">hello@evergreenchoice.com</p>
                  <p className="text-charcoal/60">support@evergreenchoice.com</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-[var(--accent-green)]/10 text-[var(--accent-green)] rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Call Us</h4>
                  <p className="text-charcoal/60">+44 (0) 20 7946 0123</p>
                  <p className="text-xs text-charcoal/40 mt-1">Mon-Fri, 9am-6pm GMT</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-[var(--accent-green)]/10 text-[var(--accent-green)] rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Visit Our Studio</h4>
                  <p className="text-charcoal/60">123 Green Lane, Bristol</p>
                  <p className="text-charcoal/60">BS1 6BY, United Kingdom</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-[var(--accent-green)]/10 text-[var(--accent-green)] rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Response Time</h4>
                  <p className="text-charcoal/60">We typically respond within 1 business day.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
