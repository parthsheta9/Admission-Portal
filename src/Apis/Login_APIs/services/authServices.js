import { axiosInstance } from "../config/axios";

async function loginSafe(credentials) {
  if (!credentials?.email || !credentials?.password) {
    return { ok: false, status: 0, message: "Email and password are required" };
  }

  // Resolve even for 4xx/5xx (so we can handle in UI without throwing)
  const resp = await axiosInstance.post("/login", credentials, {
    validateStatus: () => true,
  });

  if (resp.status >= 200 && resp.status < 300) {
    const userData = resp?.data?.data;
    if (!userData?.id || !userData?.role) {
      return {
        ok: false,
        status: resp.status,
        message: "Malformed response data",
      };
    }
    return { ok: true, status: resp.status, data: userData };
  }

  const message =
    resp?.data?.message ||
    resp?.data?.error ||
    (resp.status === 400 || resp.status === 401
      ? "Invalid credentials"
      : "Login failed");

  return { ok: false, status: resp.status, message };
}

async function signup(userData) {
  const response = await axiosInstance.post("/sign_up", userData);
  return response.data;
}

async function logout() {
  try {
    const response = await axiosInstance.post("/logout");
    return response.data;
  } finally {
    sessionStorage.removeItem("user");
  }
}

async function refreshToken() {
  const response = await axiosInstance.post("/refresh_access_token");
  return response.data;
}

async function forgotPassword(email) {
  const response = await axiosInstance.post("/send_password_mail", { email });
  return response.data;
}

async function resetPassword({ email, token, password, new_password }) {
  const response = await axiosInstance.post("/create_new_password", {
    email,
    token,
    password,
    new_password,
  });
  return response.data;
}

export const authService = {
  loginSafe,
  signup,
  logout,
  refreshToken,
  forgotPassword,
  resetPassword,
};
