// src/context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext(null); // Initialize with null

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
  const login = (userData) => {
    console.log("AuthContext: Simulating login for", userData.username);
    const userToSet = {
      id: Date.now(), // Simple fake ID
      username: userData?.username || "DemoUser",
      // Add other fields if needed, e.g., email, roles
    };
    setIsLoggedIn(true);
    setUser(userToSet);
    console.log(
      "AuthContext: State updated - isLoggedIn: true, user:",
      userToSet
    );
  };

  // Simulate logout
  const logout = () => {
    console.log("AuthContext: Simulating logout");
    setIsLoggedIn(false);
    setUser(null);
    // No need to remove localStorage here, useEffect handles it
    console.log("AuthContext: State updated - isLoggedIn: false, user: null");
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
