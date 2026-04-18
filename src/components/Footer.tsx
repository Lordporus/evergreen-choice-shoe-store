import { Leaf, Instagram, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2 group">
              <Leaf className="text-[var(--accent-green)] w-6 h-6 group-hover:rotate-12 transition-transform" />
              <span className="text-2xl font-serif font-bold text-ivory tracking-tight">
                Evergreen Choice
              </span>
            </Link>
            <p className="text-ivory/60 text-sm leading-relaxed max-w-xs">
              Handcrafted sustainable footwear designed for longevity and the planet. Walk with purpose.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[var(--accent-green)] transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[var(--accent-green)] transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[var(--accent-green)] transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="font-serif text-lg mb-6">Shop</h4>
            <ul className="flex flex-col gap-4 text-sm text-ivory/60">
              <li><Link to="/shop" className="hover:text-ivory transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-ivory transition-colors">Women's Collection</Link></li>
              <li><Link to="/shop" className="hover:text-ivory transition-colors">Men's Collection</Link></li>
              <li><Link to="/shop" className="hover:text-ivory transition-colors">Sale</Link></li>
              <li><Link to="/gift-cards" className="hover:text-ivory transition-colors">Gift Cards</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-serif text-lg mb-6">Company</h4>
            <ul className="flex flex-col gap-4 text-sm text-ivory/60">
              <li><Link to="/our-story" className="hover:text-ivory transition-colors">Our Story</Link></li>
              <li><Link to="/sustainability" className="hover:text-ivory transition-colors">Sustainability</Link></li>
              <li><Link to="/careers" className="hover:text-ivory transition-colors">Careers</Link></li>
              <li><Link to="/press" className="hover:text-ivory transition-colors">Press</Link></li>
              <li><a href="#" className="hover:text-ivory transition-colors">Journal</a></li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="font-serif text-lg mb-6">Support</h4>
            <ul className="flex flex-col gap-4 text-sm text-ivory/60">
              <li><Link to="/support/faq" className="hover:text-ivory transition-colors">FAQ</Link></li>
              <li><Link to="/support/sizing" className="hover:text-ivory transition-colors">Sizing Guide</Link></li>
              <li><Link to="/support/returns" className="hover:text-ivory transition-colors">Returns & Exchanges</Link></li>
              <li><a href="#" className="hover:text-ivory transition-colors">Track Order</a></li>
              <li><Link to="/support/contact" className="hover:text-ivory transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-ivory/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-mono uppercase tracking-widest text-ivory/40">
          <div>
            © 2025 Evergreen Choice · All Rights Reserved
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-ivory transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-ivory transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-ivory transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
