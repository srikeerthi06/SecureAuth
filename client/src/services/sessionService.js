import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const getSessions = () => API.get("/session");

export const logoutSession = (id) =>
  API.delete(`/session/${id}`);

export const logoutAllSessions = () =>
  API.delete("/session/logout-all");