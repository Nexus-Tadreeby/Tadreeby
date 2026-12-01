// src/contexts/AuthContext.jsx
import { createContext, useContext, useState } from "react";
import { clearApiCache } from "../services/apiCache";
import { setCookie, removeCookie } from "../utils/cookies";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (userData, accessToken, refreshToken) => {
    clearApiCache();
    localStorage.setItem("user", JSON.stringify(userData));
    setCookie("accessToken", accessToken);
    setCookie("refreshToken", refreshToken);
    setUser(userData);
  };

  const logout = () => {
    clearApiCache();
    localStorage.removeItem("user");
    removeCookie("accessToken");
    removeCookie("refreshToken");
    setUser(null);
  };

  const updateUser = (updates) => {
    setUser((prev) => {
      const updatedUser = { ...prev, ...updates };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      return updatedUser;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
