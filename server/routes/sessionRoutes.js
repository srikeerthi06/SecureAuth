import express from "express";

import {
  getSessions,
  logoutSession,
  logoutAllSessions,
} from "../controllers/sessionController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getSessions);

router.delete("/:id", authMiddleware, logoutSession);

router.delete(
  "/logout-all",
  authMiddleware,
  logoutAllSessions
);

export default router;