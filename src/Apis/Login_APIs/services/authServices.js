import { axiosInstance } from "../config/axios";

export const authService = {
  login: async (credentials) => {
    if (!credentials.email || !credentials.password) {
      throw new Error("Email and password are required");
    }
    try {
      const requestData = {
        user: {
          email: credentials.email,
          password: credentials.password,
        },
      };

      // Log the request before sending
      console.log("Sending login request:", {
        url: "/login",
        data: { email: requestData.user.email },
      });
      const response = await axiosInstance.post("/login", credentials);
      return response.data;
    } catch (error) {
      console.error("Login failed:", {
        status: error.response?.status,
        data: error.response?.data,
        message: error.response?.data?.message,
      });
      throw error;
    }
  },

  signup: async (userData) => {
    try {
      const response = await axiosInstance.post("/sign_up", userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  logout: async () => {
    const response = await axiosInstance.post("/logout");
    return response.data;
  },

  refreshToken: async () => {
    const response = await axiosInstance.post("/refresh_access_tokenx");
    return response.data;
  },

  forgotPassword: async (email) => {
    try {
      const response = await axiosInstance.post("/send_password_mail", {
        email,
      });
      return response.data;
    } catch (error) {
      // Transform error messages if needed
      if (error.response?.status === 404) {
        throw new Error("Email address not found");
      }
      if (error.response?.status === 429) {
        throw new Error("Too many reset attempts. Please try again later");
      }
      throw error;
    }
  },
  resetPassword: async ({ token, password, password_confirmation }) => {
    try {
      const response = await axiosInstance.post("/reset_password", {
        token,
        password,
        password_confirmation,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
