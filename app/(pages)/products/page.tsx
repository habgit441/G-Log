'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { ProductGrid } from '@/app/components/sections/ProductCard';
import { ProductFilters } from '@/app/components/sections/ProductFilters';
import { motion } from 'framer-motion';

export default function ProductsPage() {
  const [mounted, setMounted] = useState(false);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch categories
  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await axios.get('/api/products/categories');
      return response.data.data || [];
    },
    enabled: mounted,
  });

  // Fetch products with filters
  const { data: productsData, isLoading } = useQuery({
    queryKey: ['products', filters, page],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.append('page', page.toString());
      params.append('limit', '12');

      if (filters.search) params.append('search', filters.search);
      if (filters.category) params.append('category', filters.category);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
      if (filters.sort) params.append('sort', filters.sort);

      const response = await axios.get(`/api/products?${params}`);
      return response.data.data;
    },
    enabled: mounted,
  });

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Collection
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Browse our exclusive selection of premium vehicles
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            {categoriesData && (
              <ProductFilters
                categories={categoriesData}
                onFilterChange={setFilters}
                loading={isLoading}
              />
            )}
          </motion.div>

          {/* Products */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-3"
          >
            {/* Results info */}
            {productsData && (
              <div className="mb-6 text-sm text-gray-600 dark:text-gray-400">
                Showing {(page - 1) * 12 + 1} to{' '}
                {Math.min(page * 12, productsData.pagination.total)} of{' '}
                {productsData.pagination.total} products
              </div>
            )}

            {/* Product Grid */}
            {productsData && (
              <>
                <ProductGrid
                  products={productsData.products}
                  isLoading={isLoading}
                />

                {/* Pagination */}
                {productsData.pagination.pages > 1 && (
                  <div className="mt-12 flex justify-center items-center gap-2">
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      Previous
                    </button>

                    {Array.from({
                      length: Math.min(5, productsData.pagination.pages),
                    }).map((_, i) => {
                      const pageNum = i + 1;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setPage(pageNum)}
                          className={`px-4 py-2 rounded-lg transition ${
                            page === pageNum
                              ? 'bg-black dark:bg-white text-white dark:text-black'
                              : 'border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    <button
                      onClick={() =>
                        setPage(
                          Math.min(
                            productsData.pagination.pages,
                            page + 1
                          )
                        )
                      }
                      disabled={page === productsData.pagination.pages}
                      className="px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
