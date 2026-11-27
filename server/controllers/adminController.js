import User from "../models/User.js";
import LoginHistory from "../models/LoginHistory.js";

export const getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalLogins = await LoginHistory.countDocuments();

    const passkeyUsers = await User.countDocuments({
      "passkeys.0": { $exists: true },
    });

    const trustedDevices = await User.countDocuments({
      "trustedDevice.fingerprint": { $exists: true },
    });

    const highRisk = await LoginHistory.countDocuments({
      risk: "HIGH",
    });

    const blocked = await LoginHistory.countDocuments({
      status: "BLOCKED",
    });

    const recentLogins = await LoginHistory.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .limit(10);

    const riskStats = await LoginHistory.aggregate([
      {
        $group: {
          _id: "$risk",
          count: { $sum: 1 },
        },
      },
    ]);

    const browserStats = await LoginHistory.aggregate([
      {
        $group: {
          _id: "$browser",
          count: { $sum: 1 },
        },
      },
    ]);

    const platformStats = await LoginHistory.aggregate([
      {
        $group: {
          _id: "$platform",
          count: { $sum: 1 },
        },
      },
    ]);

    const loginTrend = await LoginHistory.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
            day: { $dayOfMonth: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
          "_id.day": 1,
        },
      },
    ]);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalLogins,
        passkeyUsers,
        trustedDevices,
        highRisk,
        blocked,
      },
      recentLogins,
      riskStats,
      browserStats,
      platformStats,
      loginTrend,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Unable to load admin dashboard",
    });
  }
};

// ===== USER MANAGEMENT =====

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("name email role isBlocked createdAt")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      users,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Unable to fetch users",
    });
  }
};

export const blockUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot block yourself",
      });
    }

    user.isBlocked = true;
    await user.save();

    res.json({
      success: true,
      message: `${user.email} has been blocked`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Unable to block user",
    });
  }
};

export const unblockUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.isBlocked = false;
    await user.save();

    res.json({
      success: true,
      message: `${user.email} has been unblocked`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Unable to unblock user",
    });
  }
};

export const changeUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot change your own role",
      });
    }

    user.role = role;
    await user.save();

    res.json({
      success: true,
      message: `${user.email} role updated to ${role}`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Unable to update role",
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot delete yourself",
      });
    }

    await User.findByIdAndDelete(id);

    res.json({
      success: true,
      message: `${user.email} has been deleted`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Unable to delete user",
    });
  } 
};