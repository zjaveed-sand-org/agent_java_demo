/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CART_STORAGE_KEY,
  type CartItem,
  addItem,
  getItemCount,
  getShipping,
  getSubtotal,
  loadCart,
  removeItem,
  updateItemQuantity,
} from './cartUtils';

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextType>(() => {
    const subtotal = getSubtotal(items);
    const shipping = getShipping(subtotal);
    return {
      items,
      itemCount: getItemCount(items),
      subtotal,
      shipping,
      total: subtotal + shipping,
      addToCart: (item, quantity) => setItems(prev => addItem(prev, item, quantity)),
      updateQuantity: (productId, quantity) => setItems(prev => updateItemQuantity(prev, productId, quantity)),
      removeFromCart: productId => setItems(prev => removeItem(prev, productId)),
      clearCart: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
