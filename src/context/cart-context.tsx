'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { CartItem } from '@/types';
import { useToast } from '@/hooks/use-toast';

interface CartContextType {
  cart: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string) => void;
  updateItemQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartRestaurant: () => { id: string; name: string } | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { toast } = useToast();

  const addItem = (itemToAdd: CartItem) => {
    setCart((prevCart) => {
      // Check if the cart is empty or if the item is from the same restaurant
      const isSameRestaurant = prevCart.length === 0 || prevCart[0].restaurantId === itemToAdd.restaurantId;

      if (!isSameRestaurant) {
        toast({
          variant: "destructive",
          title: "Não é possível adicionar o item",
          description: "Você só pode adicionar itens de um restaurante por vez. Limpe seu carrinho para começar um novo pedido.",
        });
        return prevCart;
      }

      const existingItem = prevCart.find((item) => item.id === itemToAdd.id);
      if (existingItem) {
        // If item exists, update its quantity
        return prevCart.map((item) =>
          item.id === itemToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // If item doesn't exist, add it to the cart
      return [...prevCart, { ...itemToAdd, quantity: 1 }];
    });
  };

  const removeItem = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  };

  const updateItemQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId ? { ...item, quantity: quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  const getCartRestaurant = () => {
    if (cart.length === 0) {
      return null;
    }
    return {
      id: cart[0].restaurantId,
      name: cart[0].restaurantName
    }
  }


  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateItemQuantity, clearCart, getCartTotal, getCartRestaurant }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
