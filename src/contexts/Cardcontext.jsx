import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider value={{ items, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};