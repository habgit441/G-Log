'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FilterProps {
  categories: string[];
  onFilterChange: (filters: any) => void;
  loading?: boolean;
}

export function ProductFilters({
  categories,
  onFilterChange,
  loading = false,
}: FilterProps) {
  const [expandedFilters, setExpandedFilters] = useState<string[]>(['price', 'category']);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest',
  });

  const handleToggleFilter = (filter: string) => {
    setExpandedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    setFilters({
      search: '',
      category: '',
      minPrice: '',
      maxPrice: '',
      sort: 'newest',
    });
    onFilterChange({});
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search cars..."
          value={filters.search}
          onChange={(e) => handleFilterChange('search', e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
        />
      </div>

      {/* Category Filter */}
      <div className="mb-6 border-b border-gray-200 dark:border-gray-800 pb-6">
        <button
          onClick={() => handleToggleFilter('category')}
          className="flex items-center justify-between w-full mb-3"
        >
          <span className="font-semibold text-black dark:text-white">Category</span>
          <motion.div
            animate={{ rotate: expandedFilters.includes('category') ? 180 : 0 }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </button>

        {expandedFilters.includes('category') && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2"
          >
            <label className="flex items-center text-sm">
              <input
                type="radio"
                name="category"
                value=""
                checked={filters.category === ''}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="mr-2"
              />
              <span>All Categories</span>
            </label>
            {categories.map((cat) => (
              <label key={cat} className="flex items-center text-sm">
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={filters.category === cat}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="mr-2"
                />
                <span className="capitalize">{cat}</span>
              </label>
            ))}
          </motion.div>
        )}
      </div>

      {/* Price Filter */}
      <div className="mb-6 border-b border-gray-200 dark:border-gray-800 pb-6">
        <button
          onClick={() => handleToggleFilter('price')}
          className="flex items-center justify-between w-full mb-3"
        >
          <span className="font-semibold text-black dark:text-white">Price Range</span>
          <motion.div
            animate={{ rotate: expandedFilters.includes('price') ? 180 : 0 }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </button>

        {expandedFilters.includes('price') && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3"
          >
            <input
              type="number"
              placeholder="Min Price"
              value={filters.minPrice}
              onChange={(e) => handleFilterChange('minPrice', e.target.value)}
              className="w-full px-3 py-2 rounded border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 text-black dark:text-white text-sm"
            />
            <input
              type="number"
              placeholder="Max Price"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              className="w-full px-3 py-2 rounded border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 text-black dark:text-white text-sm"
            />
          </motion.div>
        )}
      </div>

      {/* Sort */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-black dark:text-white mb-2">
          Sort By
        </label>
        <select
          value={filters.sort}
          onChange={(e) => handleFilterChange('sort', e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
        >
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {/* Reset Button */}
      <button
        onClick={handleReset}
        className="w-full px-4 py-2 border border-gray-200 dark:border-gray-800 text-black dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      >
        Reset Filters
      </button>
    </div>
  );
}
