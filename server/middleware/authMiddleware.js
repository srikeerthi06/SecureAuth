import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Session from "../models/Session.js";

const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Not authorized",
    });
  }

  try {
    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded:", decoded);
    // Check whether the session is still active
    const session = await Session.findOne({
      user: decoded.id,
      tokenId: decoded.tokenId,
    });
    console.log("Session:", session);
    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Session expired. Please login again.",
      });
    }

    // Update last activity time
    session.lastActive = new Date();
    await session.save();

    const user = await User.findById(decoded.id);
    console.log("User:", user);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    req.user = user;
    req.session = session;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

export default protect;