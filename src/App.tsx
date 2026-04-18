/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { track } from './lib/analytics';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OurStory from './pages/OurStory';
import Sustainability from './pages/Sustainability';
import FAQ from './pages/support/FAQ';
import SizingGuide from './pages/support/SizingGuide';
import Returns from './pages/support/Returns';
import Contact from './pages/support/Contact';
import GiftCards from './pages/GiftCards';
import OrderConfirmation from './pages/OrderConfirmation';
import Careers from './pages/Careers';
import Press from './pages/Press';
import NotFound from './pages/NotFound';

import { CartProvider } from './store/cartStore';
import { WishlistProvider } from './store/wishlistStore';
import { AuthProvider } from './store/authStore';
import AccountLogin from './pages/AccountLogin';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/** Fires an analytics page_view on every route change */
function PageTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    track('page_view', { path: pathname });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/support/faq" element={<FAQ />} />
        <Route path="/support/sizing" element={<SizingGuide />} />
        <Route path="/support/returns" element={<Returns />} />
        <Route path="/support/contact" element={<Contact />} />
        <Route path="/gift-cards" element={<GiftCards />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/press" element={<Press />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <ScrollToTop />
              <PageTracker />
            <div className="min-h-screen flex flex-col">
              <Routes>
                {/* Checkout has no header/footer as per prompt */}
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/account/login" element={<AccountLogin />} />
                
                <Route path="*" element={
                  <>
                    <Navbar />
                    <main className="grow">
                      <AnimatedRoutes />
                    </main>
                    <Footer />
                  </>
                } />
              </Routes>
            </div>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}
