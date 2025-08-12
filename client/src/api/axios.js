// client/src/api/axios.js
import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000",
});

// Attach token if exists
API.interceptors.request.use(
  (config) => {
    const stored = localStorage.getItem("userInfo");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed?.token) {
          config.headers.Authorization = `Bearer ${parsed.token}`;
        }
      } catch (err) {
        console.error("Error parsing userInfo from localStorage", err);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
