import express from "express";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", protect, (req, res) => {
  res.json({
    success: true,
    message: "Welcome to SecureAuth Dashboard",
    user: req.user,
  });
});

export default router;