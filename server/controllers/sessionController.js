import Session from "../models/Session.js";

export const getSessions = async (req, res) => {
  try {
    const sessions = await Session.find({
      user: req.user.id,
    }).sort({ loginAt: -1 });

    res.json(sessions);
  } catch (err) {
    res.status(500).json({
      message: "Unable to fetch sessions",
    });
  }
};

export const logoutSession = async (req, res) => {
  try {
    await Session.findByIdAndDelete(req.params.id);

    res.json({
      message: "Session removed successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Unable to logout session",
    });
  }
};

export const logoutAllSessions = async (req, res) => {
  try {
    await Session.deleteMany({
      user: req.user.id,
      isCurrent: false,
    });

    res.json({
      message: "Logged out from all other devices",
    });
  } catch (err) {
    res.status(500).json({
      message: "Unable to logout sessions",
    });
  }
};