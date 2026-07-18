import express from "express";
import protect from "../middleware/authMiddleware.js";
import { setupRecoveryQuestions, getRecoveryQuestions, verifyRecoveryQuestions } from "../controllers/recoveryController.js";

const router = express.Router();

// Save Recovery Questions
router.post("/setup", protect, setupRecoveryQuestions);

// Public: get recovery questions for an email
router.get("/questions", getRecoveryQuestions);

// Public: verify answers and return token
router.post("/verify", verifyRecoveryQuestions);

export default router;