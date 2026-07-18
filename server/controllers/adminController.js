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