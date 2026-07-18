import ActionLog from "../models/ActionLog.js";
import { calculateActionRisk } from "../utils/actionRiskEngine.js";

export const actionRiskMiddleware = (actionName) => {
  return async (req, res, next) => {
    try {
      const user = req.user;

      const deviceInfo = {
        fingerprint: req.body.fingerprint,
        browser: req.body.browser,
        platform: req.body.platform,
        timezone: req.body.timezone,
        ip: req.ip,
        location: req.body.location,
      };

      const risk = await calculateActionRisk({
        user,
        deviceInfo,
        action: actionName,
      });

      const actionLog = await ActionLog.create({
        userId: user._id,
        action: actionName,

        riskLevel: risk.level,
        riskScore: risk.score,

        browser: deviceInfo.browser,
        platform: deviceInfo.platform,
        ip: deviceInfo.ip,
        location: deviceInfo.location,

        status: "PENDING",
      });

      req.actionLog = actionLog;
      req.actionRisk = risk;

      switch (risk.level) {
        case "LOW":
          req.requiredVerification = ["PASSKEY"];
          break;

        case "MEDIUM":
          req.requiredVerification = ["OTP", "PASSKEY"];
          break;

        case "HIGH":
          req.requiredVerification = [
            "OTP",
            "PASSKEY",
            "SECURITY_CHALLENGE",
          ];
          break;

        case "CRITICAL":
          return res.status(403).json({
            success: false,
            message: "Critical Risk Detected",

            risk,

            actionLogId: actionLog._id,

            nextStep: "BLOCK_LOGIN",
          });
      }

      next();
    } catch (err) {
      console.error(err);

      res.status(500).json({
        success: false,
        message: "Action Risk Engine Failed",
      });
    }
  };
};