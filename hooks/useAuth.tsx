import { createContext, ReactNode } from "react";

const AuthContext = createContext({});

import React from "react";

const AuthProvider = ({ children }: { children: ReactNode }) => {
  return <AuthContext.Provider value={{}}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
