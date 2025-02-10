import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../Apis/Login_APIs/services/authServices";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {
  return useMutation({
    mutationFn: authService.login,
  });
};

export const useSignup = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authService.signup,
    onSuccess: () => {
      navigate("/login");
    },
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: authService.forgotPassword,
    onError: (error) => {
      console.error("Forgot password error:", error);
      throw error;
    },
  });
};

export const useLogout = () => {
  return useMutation({
    mutationFn: authService.logout,
  });
};

// In useAuth.js
export const useResetPassword = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authService.resetPassword,
    onSuccess: () => {
      navigate("/");
    },
  });
};
