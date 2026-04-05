import { createContext, useContext } from "react";

const ShopContext = createContext(null);

export const ShopProvider = ({ children, value }) => {
  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
};