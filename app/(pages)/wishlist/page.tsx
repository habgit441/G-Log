'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  const [wishlistItems, setWishlistItems] = useState<string[]>([]);

  useEffect(() => {
    setMounted(true);
    // Load from localStorage
    const saved = localStorage.getItem('wishlist');
    if (saved) {
      setWishlistItems(JSON.parse(saved));
    }
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20"
        >
          <h1 className="text-4xl font-bold mb-4">Wishlist</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            {wishlistItems.length === 0
              ? 'Your wishlist is empty'
              : `You have ${wishlistItems.length} item(s) in your wishlist`}
          </p>
          <a
            href="/products"
            className="inline-block px-8 py-3 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-lg hover:opacity-90 transition"
          >
            Continue Shopping
          </a>
        </motion.div>
      </div>
    </div>
  );
}
