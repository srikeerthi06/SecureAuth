import express from "express";
import protect from "../middleware/authMiddleware.js";
import requireRole from "../middleware/roleMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

router.get("/dashboard", protect, (req, res) => {
  res.json({
    success: true,
    message: "Welcome to SecureAuth Dashboard",
    user: req.user,
  });
});

// Promote a user to admin — only an existing admin can do this
router.patch("/:userId/promote", protect, requireRole("admin"), async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role === "admin") {
      return res.status(400).json({
        success: false,
        message: "User is already an admin",
      });
    }

    user.role = "admin";
    await user.save();

    return res.json({
      success: true,
      message: `${user.email} has been promoted to admin`,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

export default router;