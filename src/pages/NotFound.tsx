import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 pb-24 pt-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="font-logo text-6xl sm:text-8xl font-bold tracking-wide mb-4" style={{ color: '#85e0e0' }}>
          404
        </p>
        <h1 className="text-2xl font-display font-bold text-gray-900 mb-3">Page not found</h1>
        <p className="text-gray-500 mb-10 max-w-sm">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/product"
            className="border border-gray-300 text-gray-700 px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
