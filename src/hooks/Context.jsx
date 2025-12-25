import React, { createContext, useEffect, useState } from "react";
export const Context = createContext(null);
export const ContextProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    const storedToken = localStorage.getItem("token");
    // If no token exists, ensure localStorage is clean
    if (!storedToken) {
      localStorage.removeItem("user");
      return null;
    }
    return storedToken;
  });
  const [userToken, setUserToken] = useState(() => {
    const user = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    // If no token, clear user data as wellx
    if (!storedToken) {
      localStorage.removeItem("user");
      return null;
    }
    return user ? JSON.parse(user) : null;
  });

  const id = userToken?.id;
  const lab = userToken?.lab;

  const getRoleType = (roleId) => {
    switch (roleId) {
      case 1:
        return "superAdmin";
      case 2:
        return "admin";
      case 3:
        return "lab_manager";
      default:
        return null;
    }
  };

  const userType = userToken?.role || getRoleType(userToken?.userRole?.roleId);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }

    if (userToken) {
      localStorage.setItem("user", JSON.stringify(userToken));
    } else {
      localStorage.removeItem("user");
    }
  }, [token, userToken]);

  useEffect(() => {
    if (!token) return;

    const interval = setInterval(() => {
      removeToken();
      removeUserToken();
    }, 3 * 60 * 60 * 1000); // 3 hours

    return () => clearInterval(interval);
  }, [token]);

  const removeToken = () => {
    setToken(null);
    localStorage.removeItem("token");
  };
  const removeUserToken = () => {
    setUserToken(null);
    localStorage.removeItem("user");
  };

  const value = {
    token,
    setToken,
    userToken,
    setUserToken,
    removeToken,
    removeUserToken,
    id,
    userType,
    lab,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};
