import express from "express";
import { sendOtp, verifyOtp } from "../controllers/otpController.js";

const router = express.Router();

// Send OTP
router.post("/send", sendOtp);

// Verify OTP
router.post("/verify", verifyOtp);

export default router;