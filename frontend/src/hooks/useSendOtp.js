import { useMutation } from "@tanstack/react-query";
import { sendOtp } from "@/services/authService";

export function useSendOtp() {
  return useMutation({
    mutationFn: sendOtp,
  });
}

