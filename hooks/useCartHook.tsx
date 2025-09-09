import { createContext, ReactNode } from "react";

const useCartContext = createContext({});

import React from "react";

const CartProvider = ({ children }: { children: ReactNode }) => {
  return (
    <useCartContext.Provider value={{}}>{children}</useCartContext.Provider>
  );
};

export default CartProvider;
