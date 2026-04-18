import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="text-center max-w-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <h1 className="text-9xl font-serif text-[var(--accent-green)]/10 select-none">404</h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-4xl md:text-5xl font-serif">Lost in the Woods?</h2>
          </div>
        </motion.div>
        
        <p className="text-charcoal/60 mb-12 text-lg">
          The page you're looking for seems to have wandered off the trail. Let's get you back to civilization.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/" className="btn-primary px-8 py-4 rounded-sm font-bold flex items-center gap-2 w-full sm:w-auto justify-center">
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <button 
            onClick={() => window.history.back()}
            className="px-8 py-4 border border-charcoal/10 rounded-sm font-bold flex items-center gap-2 hover:bg-charcoal/5 transition-all w-full sm:w-auto justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
