import { createContext, useState, useEffect } from "react";
import axios from "../axiosConfig";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("userInfo");
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    const fetchUser = async () => {
      const stored = localStorage.getItem("userInfo");
      const token = stored ? JSON.parse(stored)?.token : null;
      if (!token) {
        setUser(null);
        return;
      }
      try {
        const { data } = await axios.get("/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser((prev) => ({ ...(prev || {}), ...data, token }));
      } catch {
        setUser(null);
      }
    };
    fetchUser();
  }, []);

  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
};
