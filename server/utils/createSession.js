import jwt from "jsonwebtoken";
import crypto from "crypto";
import Session from "../models/Session.js";

// Creates a Session document + signs a JWT containing that session's tokenId
const createUserSession = async (user, req) => {
  const tokenId = crypto.randomUUID();

  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0] ||
    req.socket.remoteAddress ||
    "";

  await Session.create({
    user: user._id,
    tokenId,
    device: req.body?.deviceInfo?.platform || "Unknown Device",
    browser: req.body?.deviceInfo?.browser || req.headers["user-agent"] || "Unknown Browser",
    platform: req.body?.deviceInfo?.platform || "Unknown Platform",
    ip,
    location: req.body?.deviceInfo?.location
      ? `${req.body.deviceInfo.location.latitude}, ${req.body.deviceInfo.location.longitude}`
      : "Unknown",
    isCurrent: true,
  });

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
      tokenId,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return token;
};

export default createUserSession;