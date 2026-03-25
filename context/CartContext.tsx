import React, { createContext, ReactNode, useContext, useState } from "react";

// tutorial structure
type Tutorial = {
  id: number;
  name: string;
  price: string;
  status: string;
  description: string;
  image: string;
};

// cart item includes tutorial and quantity
type CartItem = {
  tutorial: Tutorial;
  quantity: number;
};

// cart context structure
type CartContextType = {
  cart: CartItem[];
  addToCart: (tutorial: Tutorial) => void;
  removeFromCart: (id: number) => void;
  getTotalPrice: () => number;
};

// create cart context
const CartContext = createContext<CartContextType | undefined>(undefined);

// provider to manage cart state across the app
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // add tutorial to cart 
  const addToCart = (tutorial: Tutorial) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.tutorial.id === tutorial.id
      );

      if (existingItem) {
        return prevCart.map((item) =>
          item.tutorial.id === tutorial.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { tutorial, quantity: 1 }];
    });
  };

  // remove tutorial from cart
  const removeFromCart = (id: number) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.tutorial.id !== id)
    );
  };

  // calculate total price of all items in cart
  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      return total + Number(item.tutorial.price) * item.quantity;
    }, 0);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, getTotalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

// custom hook to access cart context
export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};