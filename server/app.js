import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import passkeyRoutes from "./routes/passkeyRoutes.js";
import riskRoutes from "./routes/riskRoutes.js";
import otpRoutes from "./routes/otpRoutes.js";
import loginHistoryRoutes from "./routes/loginHistoryRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import securityRoutes from "./routes/securityRoutes.js";
import recoveryRoutes from "./routes/recoveryRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/passkey", passkeyRoutes);
app.use("/api/risk", riskRoutes);
app.use("/api/otp", otpRoutes);
app.use("/api/history", loginHistoryRoutes);  
app.use("/api/dashboard", dashboardRoutes); 
app.use("/api/admin", adminRoutes);
app.use("/api/security", securityRoutes);
app.use("/api/recovery", recoveryRoutes);
app.use("/api/session", sessionRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "SecureAuth API Running 🚀",
  });
});

export default app;