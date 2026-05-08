'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem, Cart } from '@/types';

interface CartStore extends Cart {
  addItem: (productId: string, quantity: number, price: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,

      addItem: (productId: string, quantity: number, price: number) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.productId === productId
          );

          let newItems: CartItem[];
          if (existingItem) {
            newItems = state.items.map((item) =>
              item.productId === productId
                ? { ...item, quantity: item.quantity + quantity }
                : item
            );
          } else {
            newItems = [...state.items, { productId, quantity, price }];
          }

          const total = newItems.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
          );

          return {
            items: newItems,
            total,
            itemCount: newItems.reduce((acc, item) => acc + item.quantity, 0),
          };
        });
      },

      removeItem: (productId: string) => {
        set((state) => {
          const newItems = state.items.filter(
            (item) => item.productId !== productId
          );

          const total = newItems.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
          );

          return {
            items: newItems,
            total,
            itemCount: newItems.reduce((acc, item) => acc + item.quantity, 0),
          };
        });
      },

      updateQuantity: (productId: string, quantity: number) => {
        set((state) => {
          if (quantity <= 0) {
            return state;
          }

          const newItems = state.items.map((item) =>
            item.productId === productId ? { ...item, quantity } : item
          );

          const total = newItems.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
          );

          return {
            items: newItems,
            total,
            itemCount: newItems.reduce((acc, item) => acc + item.quantity, 0),
          };
        });
      },

      clearCart: () => {
        set({
          items: [],
          total: 0,
          itemCount: 0,
        });
      },

      getTotalPrice: () => get().total,
      getItemCount: () => get().itemCount,
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
