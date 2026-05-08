'use client';

import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useState, useEffect } from 'react';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const { items, removeItem, updateQuantity, clearCart, total } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch product details for cart items
  const productIds = items.map((item) => item.productId);
  const { data: productsData } = useQuery({
    queryKey: ['cart-products', productIds],
    queryFn: async () => {
      if (productIds.length === 0) return [];

      const responses = await Promise.all(
        productIds.map((id) => axios.get(`/api/products/${id}`))
      );
      return responses.map((r) => r.data.data);
    },
    enabled: mounted && productIds.length > 0,
  });

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <h1 className="text-4xl font-bold mb-4">Shopping Cart</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Your cart is empty
            </p>
            <Link
              href="/products"
              className="inline-block px-8 py-3 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-lg hover:opacity-90 transition"
            >
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-12"
        >
          Shopping Cart
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden"
            >
              {items.map((cartItem, index) => {
                const product = productsData?.find(
                  (p) => p._id === cartItem.productId
                );

                return (
                  <motion.div
                    key={cartItem.productId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-6 border-b border-gray-200 dark:border-gray-800 last:border-b-0 flex gap-6"
                  >
                    {/* Product Info */}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">
                        {product?.name || 'Loading...'}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                        {product?.description?.substring(0, 100)}...
                      </p>
                      <p className="text-2xl font-bold">
                        ₦{(cartItem.price * cartItem.quantity).toLocaleString()}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex flex-col items-end gap-4">
                      <div className="flex items-center gap-2 border border-gray-200 dark:border-gray-800 rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantity(
                              cartItem.productId,
                              cartItem.quantity - 1
                            )
                          }
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-4 py-2 font-semibold">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              cartItem.productId,
                              cartItem.quantity + 1
                            )
                          }
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => removeItem(cartItem.productId)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition"
                      >
                        <Trash2 size={20} />
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Continue Shopping */}
            <Link
              href="/products"
              className="inline-block mt-6 text-blue-600 dark:text-blue-400 hover:underline"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 h-fit"
          >
            <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              {/* Summary Items */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span>₦{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Shipping</span>
                  <span>₦5,000</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Tax (5%)</span>
                  <span>₦{Math.round(total * 0.05).toLocaleString()}</span>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-800 pt-3">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>
                      ₦
                      {(
                        total +
                        5000 +
                        Math.round(total * 0.05)
                      ).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                href={isAuthenticated() ? '/checkout' : '/auth/login'}
                className="w-full block text-center px-6 py-3 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-lg hover:opacity-90 transition mb-3"
              >
                {isAuthenticated() ? 'Proceed to Checkout' : 'Login to Checkout'}
              </Link>

              {/* Clear Cart */}
              <button
                onClick={clearCart}
                className="w-full px-6 py-3 border border-red-500 text-red-500 font-semibold rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition"
              >
                Clear Cart
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
