'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { useThemeStore } from '@/stores/themeStore';
import { motion } from 'framer-motion';
import { Menu, X, ShoppingCart, Moon, Sun, LogOut } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const cartItemCount = useCartStore((state) => state.itemCount);
  const { user, isAuthenticated, clearAuth } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();

  useEffect(() => {
    setMounted(true);
    // Hydrate auth from localStorage
    const savedAuth = localStorage.getItem('auth-storage');
    if (savedAuth) {
      try {
        const parsed = JSON.parse(savedAuth);
        if (parsed.state?.token && parsed.state?.user) {
          useAuthStore.setState(parsed.state);
        }
      } catch (error) {
        console.error('Failed to hydrate auth:', error);
      }
    }
  }, []);

  const handleLogout = () => {
    clearAuth();
    setMobileMenuOpen(false);
  };

  if (!mounted) return null;

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            className="text-2xl font-bold text-black dark:text-white"
            whileHover={{ scale: 1.05 }}
          >
            G-Log
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/products"
            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition"
          >
            Products
          </Link>
          <Link
            href="/wishlist"
            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition"
          >
            Wishlist
          </Link>

          {isAuthenticated() && user?.role === 'admin' && (
            <Link
              href="/admin/dashboard"
              className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition"
            >
              Admin
            </Link>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg transition"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon size={20} className="text-gray-700 dark:text-gray-300" />
            ) : (
              <Sun size={20} className="text-yellow-500" />
            )}
          </button>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg transition"
          >
            <ShoppingCart size={20} className="text-gray-700 dark:text-gray-300" />
            {cartItemCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
              >
                {cartItemCount}
              </motion.span>
            )}
          </Link>

          {/* Auth */}
          {isAuthenticated() && user ? (
            <div className="hidden md:flex items-center gap-2">
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg transition"
              >
                <LogOut size={20} className="text-gray-700 dark:text-gray-300" />
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/auth/login"
                className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition"
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-lg hover:opacity-90 transition"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? (
              <X size={20} className="text-gray-700 dark:text-gray-300" />
            ) : (
              <Menu size={20} className="text-gray-700 dark:text-gray-300" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="md:hidden bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-4"
        >
          <div className="flex flex-col gap-3">
            <Link href="/products" className="text-gray-700 dark:text-gray-300 p-2">
              Products
            </Link>
            <Link href="/wishlist" className="text-gray-700 dark:text-gray-300 p-2">
              Wishlist
            </Link>
            {isAuthenticated() && user?.role === 'admin' && (
              <Link
                href="/admin/dashboard"
                className="text-gray-700 dark:text-gray-300 p-2"
              >
                Admin
              </Link>
            )}
            <div className="border-t border-gray-200 dark:border-gray-800 pt-3 mt-3">
              {isAuthenticated() ? (
                <button
                  onClick={handleLogout}
                  className="w-full text-left text-gray-700 dark:text-gray-300 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    className="block text-gray-700 dark:text-gray-300 p-2"
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="block text-gray-700 dark:text-gray-300 p-2"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
