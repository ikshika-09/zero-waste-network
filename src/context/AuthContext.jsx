// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from "react";
import { useCart } from "./CartContext"; // adjust path as needed

export const AuthContext = createContext(null); // Initialize with null

export const AuthProvider = ({ children }) => {

  // Attempt to load initial state from local storage (optional persistence)

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (e) {
      console.error("Failed to parse stored user:", e);
      return null;
    }
  });

  // Update local storage when auth state changes (optional persistence)
  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn);
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [isLoggedIn, user]);

  // Simulate login
  const login = ({ token, user }) => {
    console.log("AuthContext: Logging in with real user:", user);
    setIsLoggedIn(true);
    setUser(user);
    localStorage.setItem("token", token); // store token separately
  };
  

  const logout = () => {
    console.log("AuthContext: Simulating logout");
   
  
    // Clear auth state
    setIsLoggedIn(false);
    setUser(null);
  
    // Clear everything from localStorage
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
  
    console.log("AuthContext: Cleared all auth-related storage");
  };
  

  const value = { isLoggedIn, user, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
