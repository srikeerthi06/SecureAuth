import express from "express";
import protect from "../middleware/authMiddleware.js";
import { actionRiskMiddleware } from "../middleware/actionRiskMiddleware.js";
import {
  initiateProtectedAction,
  completeProtectedAction,
  changePassword,
} from "../controllers/securityController.js";

import { changeEmail, getTrustedDevices, removeTrustedDevice } from "../controllers/securityController.js";

const router = express.Router();

router.post(
  "/change-password/initiate",
  protect,
  actionRiskMiddleware("CHANGE_PASSWORD"),
  initiateProtectedAction
);
router.post(
  "/change-password",
  protect,
  changePassword
);
router.post(
  "/complete",
  protect,
  completeProtectedAction
);

router.post("/change-email", protect, changeEmail);

router.get("/trusted-devices", protect, getTrustedDevices);

router.delete("/trusted-devices", protect, removeTrustedDevice);

export default router;