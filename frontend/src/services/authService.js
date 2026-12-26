import api from "./api";

// Send OTP to user's phone number
export const sendOtp = async (phone) => {
  const response = await api.post("/auth/send-otp", {
    phone,
  });

  return response.data;
};

// Verify OTP code
export const verifyOtp = async (phone, code) => {
  const response = await api.post("/auth/verify-otp", {
    phone,
    code,
  });

  return response.data;
};

// Refresh access token
export const refreshToken = async () => {
  const response = await api.post("/auth/refresh-token");

  return response.data;
};

// Logout user
export const logout = async () => {
  const response = await api.post("/auth/logout");

  return response.data;
};

// Get current authenticated user
export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};
