import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  registerOptions,
  registerVerify,
  loginOptions,
  loginVerify,
  listPasskeys,
  getSecurityAuthenticationOptions,
  verifySecurityAuthentication,
} from "../controllers/passkeyController.js";

const router = express.Router();

// Registration
router.post("/register/options", registerOptions);
router.post("/register/verify", registerVerify);

// Login
router.post("/login/options", loginOptions);
router.post("/login/verify", loginVerify);

// List user's passkeys
router.get("/list", protect, listPasskeys);

// Test Route
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Passkey route is working!",
  });
});

export default router;