import { useState, useEffect } from 'react';
import { Search, Heart, ShoppingCart, Menu, X, Leaf, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

import { useCart } from '../store/cartStore';
import { useWishlist } from '../store/wishlistStore';
import { useAuth } from '../store/authStore';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, logout, isAuthenticated } = useAuth();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const navLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'Collections', href: '/shop' },
    { name: 'Our Story', href: '/our-story' },
    { name: 'Sustainability', href: '/sustainability' },
    { name: 'Journal', href: '#' },
  ];

  const isHome = location.pathname === '/';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 md:px-12 ${
        isScrolled || !isHome ? 'bg-[var(--bg-primary)]/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <Leaf className="text-[var(--accent-green)] w-6 h-6 group-hover:rotate-12 transition-transform" />
          <span className="text-2xl font-serif font-bold text-[var(--accent-green)] tracking-tight">
            Evergreen Choice
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-sm font-medium hover:text-[var(--accent-green)] transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center gap-5">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full hover:bg-charcoal/5 dark:hover:bg-ivory/5 transition-colors"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button className="hover:text-[var(--accent-green)] transition-colors hidden sm:block">
            <Search className="w-5 h-5" />
          </button>
          <Link to="/shop" className="hover:text-[var(--accent-green)] transition-colors hidden sm:block relative">
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[var(--accent-sienna)] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link to="/cart" className="hover:text-[var(--accent-green)] transition-colors relative">
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[var(--accent-sienna)] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
          
          {/* User Account */}
          <div className="relative">
            {isAuthenticated ? (
              <button 
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="flex items-center gap-2 group"
              >
                <div className="w-8 h-8 rounded-full bg-[var(--accent-green)] text-white flex items-center justify-center text-xs font-bold border-2 border-transparent group-hover:border-[var(--accent-green)]/20 transition-all">
                  {user?.name.charAt(0)}
                </div>
                <span className="hidden lg:block text-sm font-medium">Hi, {user?.name.split(' ')[0]}</span>
              </button>
            ) : (
              <Link to="/account/login" className="text-sm font-medium hover:text-[var(--accent-green)] transition-colors hidden md:block">
                Sign In
              </Link>
            )}

            <AnimatePresence>
              {isUserDropdownOpen && isAuthenticated && (
                <>
                  <div 
                    className="fixed inset-0 z-[-1]" 
                    onClick={() => setIsUserDropdownOpen(false)} 
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 top-full mt-4 w-56 bg-[var(--bg-primary)] border border-charcoal/5 shadow-2xl rounded-sm overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-charcoal/5 bg-[var(--bg-secondary)]/50">
                      <p className="text-xs font-mono uppercase tracking-widest text-charcoal/40 mb-1">Account</p>
                      <p className="text-sm font-medium truncate">{user?.email}</p>
                    </div>
                    <div className="py-2">
                      <Link to="/account/dashboard" className="flex items-center px-4 py-3 text-sm hover:bg-charcoal/5 transition-colors" onClick={() => setIsUserDropdownOpen(false)}>My Orders</Link>
                      <Link to="/wishlist" className="flex items-center px-4 py-3 text-sm hover:bg-charcoal/5 transition-colors" onClick={() => setIsUserDropdownOpen(false)}>Wishlist</Link>
                      <Link to="/account/settings" className="flex items-center px-4 py-3 text-sm hover:bg-charcoal/5 transition-colors" onClick={() => setIsUserDropdownOpen(false)}>Settings</Link>
                    </div>
                    <div className="p-2 border-t border-charcoal/5">
                      <button 
                        onClick={() => { logout(); setIsUserDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded-sm transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden hover:text-[var(--accent-green)] transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-charcoal/20 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-[var(--bg-primary)] z-[70] p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 rounded-full border border-charcoal/10"
                >
                  {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-8 h-8" />
                </button>
              </div>
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="text-2xl font-serif font-medium hover:text-[var(--accent-green)] transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <hr className="border-charcoal/10 my-4" />
                <button className="text-left text-lg font-medium hover:text-[var(--accent-green)] transition-colors">Sign In</button>
                <button className="text-left text-lg font-medium hover:text-[var(--accent-green)] transition-colors">Search</button>
                <Link to="/cart" className="text-left text-lg font-medium hover:text-[var(--accent-green)] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                  Cart ({itemCount})
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
