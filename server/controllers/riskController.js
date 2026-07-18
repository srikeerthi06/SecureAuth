import User from "../models/User.js";
import { calculateRisk } from "../utils/riskEngine.js";
import LoginHistory from "../models/LoginHistory.js";

export const analyzeRisk = async (req, res) => {
  try {
    const { email, deviceInfo } = req.body;

    // Validate input
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Get current IP
    const currentIP =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket.remoteAddress;

    // First login after enabling Adaptive Authentication
    if (!user.trustedDevice || !user.trustedDevice.fingerprint) {
      user.trustedDevice = {
        fingerprint: deviceInfo?.fingerprint,
        browser: deviceInfo?.browser,
        platform: deviceInfo?.platform,
        language: deviceInfo?.language,
        timezone: deviceInfo?.timezone,
        screen: deviceInfo?.screen,
        location: deviceInfo?.location,
        ip: currentIP,
      };

      await user.save();

      return res.status(200).json({
        success: true,
        risk: "LOW",
        score: 0,
        reasons: ["Trusted device registered"],
        trustedDeviceRegistered: true,
      });
    }

    // Debug logs
    console.log("===== TRUSTED DEVICE =====");
    console.log(user.trustedDevice);

    console.log("===== CURRENT DEVICE =====");
    console.log(deviceInfo);

    // Calculate Risk
    const result = calculateRisk(
      user.trustedDevice,
      deviceInfo,
      currentIP
    );

    console.log("========== RISK RESULT ==========");
    console.log(result);

    // Decide login status
    let status = "SUCCESS";

    if (result.level === "MEDIUM") {
      status = "OTP_REQUIRED";
    }

    if (result.level === "HIGH") {
      status = "BLOCKED";
    }

    // Save Login History
    await LoginHistory.create({
      userId: user._id,
      email: user.email,
      risk: result.level,
      score: result.score,
      reasons: result.reasons,
      status,
      browser: deviceInfo.browser,
      platform: deviceInfo.platform,
      ip: currentIP,
      fingerprint: deviceInfo.fingerprint,
      location: deviceInfo.location,
    });

    // Return Risk Result
    return res.status(200).json({
      success: true,
      risk: result.level,
      score: result.score,
      reasons: result.reasons,
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Risk analysis failed",
    });
  }
};