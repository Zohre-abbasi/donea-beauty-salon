"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

import { refreshToken } from "@/services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const sessionRestorePromise = useRef(null);

  useEffect(() => {
    let isActive = true;

    const hasSession = localStorage.getItem("donea_has_session") === "true";

    if (!hasSession) {
      setIsLoading(false);

      return () => {
        isActive = false;
      };
    }

    if (!sessionRestorePromise.current) {
      sessionRestorePromise.current = refreshToken();
    }

    sessionRestorePromise.current
      .then((response) => {
        if (!isActive) return;

        setUser(response.user);
        setAccessToken(response.accessToken);
        setIsAuthenticated(true);
      })
      .catch((error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem("donea_has_session");
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const login = (userData, token) => {
    localStorage.setItem("donea_has_session", "true");

    setUser(userData);
    setAccessToken(token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("donea_has_session");

    setUser(null);
    setAccessToken(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    accessToken,
    isAuthenticated,
    isLoading,
    login,
    logout,
    setUser,
    setAccessToken,
    setIsAuthenticated,
    setIsLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
