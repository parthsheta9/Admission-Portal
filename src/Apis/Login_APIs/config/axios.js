import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // Changed to true for cookie-based auth
  timeout: 10000, // Add timeout
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Add this to track if we are refreshing
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });

  failedQueue = [];
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Don't retry auth endpoints
    if (
      originalRequest.url?.includes("/login") ||
      originalRequest.url?.includes("/sign_up") ||
      originalRequest.url?.includes("/refresh_access_token")
    ) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // If we're already refreshing, queue this request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => {
            return axiosInstance(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Use the correct endpoint (you had 'x' at the end)
        const response = await axiosInstance.post("/refresh_access_token");

        // Store the response data in sessionStorage
        if (response.data?.data?.id && response.data?.data?.role) {
          const userData = {
            id: response.data.data.id,
            role: response.data.data.role,
          };

          sessionStorage.setItem("user", JSON.stringify(userData));

          // Trigger a custom event to update the AuthContext
          window.dispatchEvent(
            new CustomEvent("userUpdated", {
              detail: userData,
            })
          );
        }

        processQueue(null);
        isRefreshing = false;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        console.error("Token refresh failed:", refreshError);
        processQueue(refreshError, null);
        isRefreshing = false;

        // Clear user data
        sessionStorage.removeItem("user");

        // Trigger logout event
        window.dispatchEvent(new CustomEvent("forceLogout"));

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
