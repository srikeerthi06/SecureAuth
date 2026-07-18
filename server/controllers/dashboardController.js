import User from "../models/User.js";
import LoginHistory from "../models/LoginHistory.js";

export const getDashboard = async (req, res) => {
  try {
    console.log("===== JWT USER =====");
    console.log(req.user);

    // Get logged-in user from JWT
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    console.log("===== DASHBOARD USER =====");
    console.log(JSON.stringify(user, null, 2));

    console.log("Current User ID:", user._id.toString());

    // Fetch login history
    const history = await LoginHistory.find({
      userId: user._id,
    }).sort({ createdAt: -1 });

    console.log("===== LOGIN HISTORY =====");
    console.log(history);

    const dashboard = {
      user: {
        name: user.name,
        email: user.email,
      },

      security: {
        trustedDevices:
          user.trustedDevice && user.trustedDevice.fingerprint
            ? 1
            : 0,

        passkeyEnabled: user.passkeys.length > 0,

        otpEnabled: true,

        totalLogins: history.length,

        lastLogin:
          history.length > 0
            ? history[0].createdAt
            : null,
      },

      recentActivity: history.slice(0, 5),
    };

    return res.status(200).json({
      success: true,
      dashboard,
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Unable to load dashboard",
    });
  }
};