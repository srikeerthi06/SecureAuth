import express from "express";
import { verifyJWT } from "../middleware/authMiddleware.js";
import { actionRiskMiddleware } from "../middleware/actionRiskMiddleware.js";
import {
  initiateProtectedAction,
  completeProtectedAction,
} from "../controllers/securityController.js";

const router = express.Router();

router.post(
  "/change-password/initiate",
  verifyJWT,
  actionRiskMiddleware("CHANGE_PASSWORD"),
  initiateProtectedAction
);

router.post(
  "/complete",
  verifyJWT,
  completeProtectedAction
);

export default router;