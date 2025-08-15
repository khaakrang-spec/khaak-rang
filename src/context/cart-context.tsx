// context/cart-context.tsx
'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '@/types';

interface CartContextType {
  cart: CartItem[];
  cartTotal: number;
  totalItems: number;
  addToCart: {
    (product: Product, quantity?: number, selectedSize?: string): void;
    (item: CartItem): void;
  };
  removeFromCart: (productId: string) => void;
  updateSize: (productId: string, size: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to parse cart', error);
        localStorage.removeItem('cart');
      }
    }
    setIsInitialized(true);
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart, isInitialized]);

  const addToCart = (item: Product | CartItem, quantity?: number, selectedSize?: string) => {
    setCart(prev => {
      // Handle both call signatures
      const cartItem: CartItem = 'quantity' in item 
        ? item 
        : { 
            ...item, 
            quantity: quantity || 1, 
            selectedSize,
            selectedColor: undefined 
          };

      const existingItem = prev.find(prevItem => 
        prevItem.id === cartItem.id && 
        prevItem.selectedSize === cartItem.selectedSize &&
        prevItem.selectedColor === cartItem.selectedColor
      );
      
      if (existingItem) {
        return prev.map(prevItem =>
          prevItem.id === cartItem.id && 
          prevItem.selectedSize === cartItem.selectedSize &&
          prevItem.selectedColor === cartItem.selectedColor
            ? { ...prevItem, quantity: prevItem.quantity + cartItem.quantity }
            : prevItem
        );
      }
      
      return [...prev, cartItem];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateSize = (productId: string, size: string) => {
    setCart(prev =>
      prev.map(item => 
        item.id === productId ? { ...item, selectedSize: size } : item
      )
    );
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev =>
      prev.map(item => 
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        cartTotal,
        totalItems,
        addToCart,
        removeFromCart,
        updateSize,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}