import React, { createContext, ReactNode, useContext, useState } from "react";

// user type definition
type User = {
  id: number;
  username: string;
  role: string;
};

// context structure for authentication
type AuthContextType = {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
};

// create authentication context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// provider to wrap the app and share auth state
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null); // store logged-in user

  // set user data after successful login
  const login = (userData: User) => {
    setUser(userData);
  };

  // clear user data on logout
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// custom hook to access auth context easily
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};