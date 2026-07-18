import api from "./api";

export const sendOtp = (email) => {
  return api.post("/otp/send", { email });
};

export const verifyOtp = (email, otp) => {
  return api.post("/otp/verify", {
    email,
    otp,
  });
};