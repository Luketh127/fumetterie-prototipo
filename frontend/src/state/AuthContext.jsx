import { createContext, useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

axios.defaults.baseURL = API + "/api";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("auth");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => (user ? user.token : null));

  useEffect(() => {
    if (user?.token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${user.token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  }, [user]);

  const login = (payload) => {
    setUser(payload);
    setToken(payload.token);
    localStorage.setItem("auth", JSON.stringify(payload));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("auth");
  };

  const value = useMemo(() => ({ user: user?.user, raw: user, token, login, logout }), [user, token]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthCtx);
  return {
    user: ctx?.user || null,
    token: ctx?.token || null,
    login: ctx?.login,
    logout: ctx?.logout
  };
};
