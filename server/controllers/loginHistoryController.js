import LoginHistory from "../models/LoginHistory.js";

export const getLoginHistory = async (req, res) => {
  try {
    const { email } = req.params;

    const history = await LoginHistory.find({ email })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      history,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Unable to fetch login history",
    });
  }
};