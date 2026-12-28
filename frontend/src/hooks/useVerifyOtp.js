import { useMutation } from "@tanstack/react-query";
import { verifyOtp } from "@/services/authService";

export function useVerifyOtp() {
  return useMutation({
    mutationFn: ({ phone, code }) => verifyOtp(phone, code),
  });
}


