import React, { createContext, useContext, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Initialize from sessionStorage
    const savedUser = sessionStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleUserUpdated = (event) => {
      const userData = event.detail;
      setUser(userData);
    };

    const handleForceLogout = () => {
      setUser(null);
    };

    // Listening the storage changes from axios interceptor
    window.addEventListener("userUpdated", handleUserUpdated);
    window.addEventListener("forceLogout", handleForceLogout);

    return () => {
      window.removeEventListener("userUpdated", handleUserUpdated);
      window.removeEventListener("forceLogout", handleForceLogout);
    };
  }, []);

  const login = (data) => {
    const userData = {
      id: data.id,
      role: data.role,
    };
    setUser(userData);
    console.log(userData);
    sessionStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("user");
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const value = {
    user,
    login,
    logout,
    changeLanguage,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
