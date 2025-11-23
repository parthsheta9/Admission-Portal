import { useMutation } from "@tanstack/react-query";
import { authService } from "../Apis/Login_APIs/services/authServices";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {
  return useMutation({
    mutationFn: authService.loginSafe, // returns { ok, status, data? | message? }
    throwOnError: false,
    onError: (error) => {
      // Only true network/transport errors hit onError (validateStatus handles HTTP)
      if (axios.isAxiosError(error)) {
        console.error("Login network error (AxiosError):", error.message);
      } else {
        console.error("Login network error:", error);
      }
    },
  });
};

export const useSignup = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: authService.signup,
    throwOnError: false,
    onSuccess: () => navigate("/login"),
    onError: (error) => console.error("Signup error:", error),
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: authService.forgotPassword,
    onError: (error) => console.error("Forgot password error:", error),
  });
};

export const useLogout = () => {
  return useMutation({
    mutationFn: authService.logout,
    onError: (error) => console.error("Logout error:", error),
  });
};

export const useResetPassword = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: authService.resetPassword,
    onSuccess: () => navigate("/"),
    onError: (error) => console.error("Reset password error:", error),
  });
};
