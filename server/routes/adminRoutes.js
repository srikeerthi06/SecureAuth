import express from "express";
import {
  getAdminDashboard,
  getAllUsers,
  blockUser,
  unblockUser,
  changeUserRole,
  deleteUser,
} from "../controllers/adminController.js";
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/dashboard", protect, adminOnly, getAdminDashboard);

router.get("/users", protect, adminOnly, getAllUsers);
router.put("/user/:id/block", protect, adminOnly, blockUser);
router.put("/user/:id/unblock", protect, adminOnly, unblockUser);
router.put("/user/:id/role", protect, adminOnly, changeUserRole);
router.delete("/user/:id", protect, adminOnly, deleteUser);

export default router;