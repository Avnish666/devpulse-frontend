import axios from "axios";

const api = axios.create({
  baseURL: "https://devpulse-1z97.onrender.com",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle expired or invalid JWT
api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("jwt");

      window.location.replace("/");
    }

    return Promise.reject(error);
  }
);

export default api;
