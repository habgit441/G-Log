'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { useCartStore } from '@/stores/cartStore';
import { Heart, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onWishlistToggle?: (productId: string) => void;
  isWishlisted?: boolean;
}

export function ProductCard({
  product,
  onWishlistToggle,
  isWishlisted = false,
}: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAdding(true);
    addItem(product._id, 1, product.price);
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <Link href={`/product/${product._id}`}>
      <motion.div
        className="group h-full"
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <div className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 h-full flex flex-col hover:shadow-lg dark:hover:shadow-xl dark:hover:shadow-gray-900 transition-shadow">
          {/* Image Container */}
          <div className="relative w-full aspect-video bg-gray-100 dark:bg-gray-800 overflow-hidden">
            <Image
              src={product.images[0] || '/placeholder.jpg'}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />

            {/* Wishlist Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                onWishlistToggle?.(product._id);
              }}
              className="absolute top-3 right-3 bg-white dark:bg-gray-900 p-2 rounded-lg shadow-md hover:shadow-lg transition"
            >
              <Heart
                size={20}
                className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}
              />
            </motion.button>

            {/* Stock Badge */}
            {product.stock < 5 && product.stock > 0 && (
              <div className="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-semibold px-3 py-1 rounded">
                Low Stock
              </div>
            )}
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="text-white font-semibold">Out of Stock</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4 flex-1 flex flex-col">
            <h3 className="text-lg font-semibold text-black dark:text-white mb-2 line-clamp-2">
              {product.name}
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
              {product.description}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={i < Math.round(product.rating) ? 'text-yellow-500' : 'text-gray-300'}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                ({product.reviews?.length || 0})
              </span>
            </div>

            {/* Price and Button */}
            <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <div className="text-2xl font-bold text-black dark:text-white">
                ₦{product.price.toLocaleString()}
              </div>
              <motion.button
                onClick={handleAddToCart}
                disabled={product.stock === 0 || isAdding}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black dark:bg-white text-white dark:text-black p-2 rounded-lg hover:opacity-90 disabled:opacity-50 transition"
              >
                <ShoppingCart size={20} />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  onWishlistToggle?: (productId: string) => void;
  wishlistItems?: string[];
}

export function ProductGrid({
  products,
  isLoading = false,
  onWishlistToggle,
  wishlistItems = [],
}: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 animate-pulse"
          >
            <div className="w-full aspect-video bg-gray-200 dark:bg-gray-800" />
            <div className="p-4 space-y-3">
              <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded" />
              <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
              <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {products.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
          onWishlistToggle={onWishlistToggle}
          isWishlisted={wishlistItems.includes(product._id)}
        />
      ))}
    </motion.div>
  );
}
