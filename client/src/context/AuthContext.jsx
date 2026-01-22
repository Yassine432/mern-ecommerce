import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "../axiosConfig";

const AuthContext = createContext(null);

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("userInfo");
    return stored ? JSON.parse(stored) : null;
  });

  const [token, setToken] = useState(() => {
    const stored = localStorage.getItem("userInfo");
    try {
      return stored ? JSON.parse(stored)?.token : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  }, [token]);

  useEffect(() => {
    const verifyAuth = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get("/api/auth/me");
        setUser((prev) => {
          const nextUser = { ...(prev || {}), ...res.data, token };
          localStorage.setItem("userInfo", JSON.stringify(nextUser));
          return nextUser;
        });
      } catch (error) {
        setUser(null);
        setToken(null);
        localStorage.removeItem("userInfo");
      } finally {
        setLoading(false);
      }
    };

    verifyAuth();
  }, [token]);

  const login = async (email, password) => {
    const res = await axios.post("/api/auth/login", {
      email,
      password,
    });

    setUser(res.data);
    setToken(res.data.token);
    localStorage.setItem("userInfo", JSON.stringify(res.data));
  };

  const register = async (formData) => {
    const res = await axios.post("/api/auth/register", formData);

    setUser(res.data);
    setToken(res.data.token);
    localStorage.setItem("userInfo", JSON.stringify(res.data));
  };

  // Logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("userInfo");
  };

  const value = {
    user,
    token,
    isAuthenticated: !!user,
    loading,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
