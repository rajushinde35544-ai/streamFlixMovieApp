// src/context/AuthContext.jsx
// Makes "who is logged in" available to every component in the app.

import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // on first load, check if the user is already logged in (saved in localStorage)
  useEffect(() => {
    const savedUser = localStorage.getItem("streamflix_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // ---- SIGNUP ----
  // backend only returns a success message, no token, so we do NOT log the user in here.
  // the Signup page will redirect to /login after this succeeds.
  const signup = async (name, email, password) => {
    const { data } = await api.post("/register", { name, email, password });
    return data; // { message: "Register successfully" }
  };

  // ---- LOGIN ----
  // backend returns { id, name, email, role, token } directly (flat, not nested)
  const login = async (email, password) => {
    const { data } = await api.post("/login", { email, password });

    const loggedInUser = {
      id: data.id,
      name: data.name,
      email: data.email,
      role: data.role,
    };

    localStorage.setItem("streamflix_token", data.token);
    localStorage.setItem("streamflix_user", JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    return loggedInUser;
  };

  // ---- LOGOUT ----
  const logout = () => {
    localStorage.removeItem("streamflix_token");
    localStorage.removeItem("streamflix_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
