import React, { createContext, useEffect, useState } from "react";

export const Context = createContext(null);

export const ContextProvider = ({ children }) => {
  // Token state
  const [token, setToken] = useState(() => {
    const storedToken = localStorage.getItem("token");
    if (!storedToken) {
      localStorage.removeItem("user");
      return null;
    }
    return storedToken;
  });

  // User state
  const [userToken, setUserToken] = useState(() => {
    const user = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (!storedToken) {
      localStorage.removeItem("user");
      return null;
    }
    return user ? JSON.parse(user) : null;
  });

  const { id, lab } = userToken || {};

  // User info
  const getRoleType = (roleId) => {
    if (roleId === 1) return "superAdmin";
    if (roleId === 2) return "admin";
    if (roleId === 3) return "lab_manager";
    return null;
  };

  const userType = userToken?.role || getRoleType(userToken?.userRole?.roleId);

  // Sync token & user to localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    }
    if (userToken) {
      localStorage.setItem("user", JSON.stringify(userToken));
    }
  }, [token, userToken]);

  // Remove token & user together
  const removeAuth = () => {
    setToken(null);
    setUserToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const value = {
    token,
    setToken,
    userToken,
    setUserToken,
    removeAuth,
    id,
    userType,
    lab,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};
