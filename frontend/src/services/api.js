import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

// Add token to requests automatically
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access") || localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("Request with token:", config.url, "Token:", token.substring(0, 20) + "...");
    } else {
      console.warn("No token found in localStorage for request:", config.url);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle error responses
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // Log error for debugging
    if (error.response) {
      console.error("API Error:", error.response.status, error.response.data);
      
      // If 401 and we haven't tried to refresh yet
      if (error.response.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        
        // Try to refresh token
        const refreshToken = localStorage.getItem("refresh");
        if (refreshToken) {
          try {
            const response = await axios.post("http://127.0.0.1:8000/api/token/refresh/", {
              refresh: refreshToken
            });
            
            const { access } = response.data;
            localStorage.setItem("access", access);
            localStorage.setItem("token", access);
            
            // Retry original request with new token
            originalRequest.headers.Authorization = `Bearer ${access}`;
            return API(originalRequest);
          } catch (refreshError) {
            // Refresh failed, redirect to login
            console.error("Token refresh failed:", refreshError);
            localStorage.removeItem("access");
            localStorage.removeItem("token");
            localStorage.removeItem("refresh");
            window.location.href = "/";
            return Promise.reject(refreshError);
          }
        } else {
          // No refresh token, redirect to login
          localStorage.removeItem("access");
          localStorage.removeItem("token");
          localStorage.removeItem("refresh");
          window.location.href = "/";
        }
      }
    } else if (error.request) {
      console.error("Network Error:", error.request);
    } else {
      console.error("Error:", error.message);
    }
    return Promise.reject(error);
  }
);

export default API;
