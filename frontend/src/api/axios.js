// src/api/axios.js
// One central place to configure how we talk to our backend.

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
});

// runs before every request - automatically attaches the JWT token
// as "Authorization: Bearer <token>", matching our backend's protectAuth middleware
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("streamflix_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
