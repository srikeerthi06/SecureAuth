import express from "express";
import { getLoginHistory } from "../controllers/loginHistoryController.js";

const router = express.Router();

router.get("/:email", getLoginHistory);

export default router;