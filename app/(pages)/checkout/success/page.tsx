'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-8 max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
          className="mb-6"
        >
          <CheckCircle size={64} className="mx-auto text-green-500" />
        </motion.div>

        <h1 className="text-3xl font-bold mb-4">Order Confirmed!</h1>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Thank you for your purchase. Your order has been successfully placed.
        </p>

        {orderId && (
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">Order ID</p>
            <p className="font-mono text-lg font-semibold">{orderId}</p>
          </div>
        )}

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
          A confirmation email has been sent to your inbox. You can track your
          order status in your account.
        </p>

        <div className="flex flex-col gap-3">
          <Link
            href="/"
            className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-lg hover:opacity-90 transition"
          >
            Continue Shopping
          </Link>
          <Link
            href="/auth/login"
            className="px-6 py-3 border border-gray-200 dark:border-gray-800 text-black dark:text-white font-semibold rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            View My Orders
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
