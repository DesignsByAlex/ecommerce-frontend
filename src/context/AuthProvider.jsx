// src/context/AuthProvider.jsx
import { useState, useEffect } from "react";
import api from "../services/api";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Cargar usuario si hay token guardado
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  // Login conectado al backend
  const login = async (email, password) => {
    try {
      const res = await api.post("/auth/login", { email, password });

      const token = res.data.token;
      const userData = res.data.user;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));

      setUser(userData);
      return { ok: true, user: userData };

    } catch (err) {
      return { ok: false, error: err.response?.data?.error || "Error al iniciar sesión" };
    }
  };

  // Registro conectado al backend
  const register = async (name, email, password, role = "cliente") => {
    try {
      const res = await api.post("/auth/register", {
        name,
        email,
        password,
        role,
      });

      return { ok: true, message: res.data.message };

    } catch (err) {
      return {
        ok: false,
        error: err.response?.data?.error || "Error al registrar usuario",
      };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};
