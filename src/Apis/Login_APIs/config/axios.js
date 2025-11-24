import axios from "axios";

const BASE_URL = "https://masterbewerberportal.wiwi.uni-goettingen.de/api";

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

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

const AUTH_ENDPOINTS = [
  "/login",
  "/sign_up",
  "/refresh_access_token",
  "/send_password_mail",
  "/create_new_password",
];

const isAuthEndpoint = (url) => {
  if (!url) return false;
  return AUTH_ENDPOINTS.some((endpoint) => url.includes(endpoint));
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error?.config;

    console.log("Axios interceptor - Request URL:", originalRequest?.url);
    console.log("Axios interceptor - Error status:", error?.response?.status);

    // Never retry /login or other auth endpoints
    if (isAuthEndpoint(originalRequest?.url)) {
      console.log(
        "Auth endpoint detected, not retrying:",
        originalRequest?.url
      );
      return Promise.reject(error);
    }

    // Refresh flow for 401s on protected endpoints
    if (
      error?.response?.status === 401 &&
      originalRequest &&
      !originalRequest?._retry
    ) {
      console.log("401 error on protected endpoint, attempting token refresh");

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => axiosInstance(originalRequest))
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        console.log("Attempting token refresh...");
        const response = await axiosInstance.post("/refresh_access_token");

        if (response?.data?.data?.id && response?.data?.data?.role) {
          const userData = {
            id: response.data.data.id,
            role: response.data.data.role,
            firstname: response.data.data.firstname,
            lastname: response.data.data.lastname,
          };
          sessionStorage.setItem("user", JSON.stringify(userData));
          window.dispatchEvent(
            new CustomEvent("userUpdated", { detail: userData })
          );
        }

        processQueue(null);
        console.log("Token refresh successful, retrying original request");
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        console.error("Token refresh failed:", refreshError);
        processQueue(refreshError, null);
        sessionStorage.removeItem("user");
        window.dispatchEvent(new CustomEvent("forceLogout"));
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
