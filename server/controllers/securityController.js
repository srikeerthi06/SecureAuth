import ActionLog from "../models/ActionLog.js";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

// -------------------------------
// 1. Initiate Protected Action
// -------------------------------
export const initiateProtectedAction = async (req, res) => {
  try {
    return res.json({
      success: true,
      actionLogId: req.actionLog._id,
      risk: req.actionRisk,
      nextStep: req.requiredVerification,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
// -------------------------------
// 2. Complete Protected Action
// -------------------------------
export const completeProtectedAction = async (req, res) => {
  try {
    const { actionLogId } = req.body;

    const log = await ActionLog.findById(actionLogId);

    if (!log) {
      return res.status(404).json({
        success: false,
        message: "Action not found",
      });
    }

    log.status = "VERIFIED";
    await log.save();

    return res.json({
      success: true,
      message: "Verification Successful",
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// -------------------------------
// 3. Change Password
// -------------------------------
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, actionLogId } = req.body;

    const log = await ActionLog.findById(actionLogId);

    if (!log || log.status !== "VERIFIED") {
      return res.status(403).json({
        success: false,
        message: "Complete verification first",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;

    await user.save();

    return res.json({
      success: true,
      message: "Password changed successfully",
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// -------------------------------
// Change Email
// -------------------------------
export const changeEmail = async (req, res) => {
  try {
    const { currentPassword, newEmail } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Current password is incorrect" });
    }

    // Basic validation
    if (!newEmail || !newEmail.includes("@")) {
      return res.status(400).json({ success: false, message: "Valid new email is required" });
    }

    user.email = newEmail.toLowerCase();
    await user.save();

    return res.json({ success: true, message: "Email changed successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

// -------------------------------
// Trusted Devices (basic)
// -------------------------------
export const getTrustedDevices = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).lean();

    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    // Return as array for compatibility
    const devices = user.trustedDevice && user.trustedDevice.fingerprint ? [user.trustedDevice] : [];

    return res.json({ success: true, devices });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const removeTrustedDevice = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    user.trustedDevice = {};
    await user.save();

    return res.json({ success: true, message: "Trusted device removed" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};