import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import Session from "../models/Session.js";
import { v4 as uuidv4 } from "uuid";
import { parseUserAgent } from "../utils/parseUserAgent.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, deviceInfo, role, adminCode } = req.body;
    console.log("========== REGISTER REQUEST ==========");
    console.log(req.body);
    console.log("Device Info:", deviceInfo);

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    let finalRole = "user";
    if (role === "admin") {
      if (adminCode !== process.env.ADMIN_INVITE_CODE) {
        return res.status(403).json({
          success: false,
          message: "Invalid admin invite code",
        });
      }
      finalRole = "admin";
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const ip =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket.remoteAddress;

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: finalRole,

      trustedDevice: {
        fingerprint: deviceInfo?.fingerprint,
        browser: deviceInfo?.browser,
        platform: deviceInfo?.platform,
        language: deviceInfo?.language,
        timezone: deviceInfo?.timezone,
        screen: deviceInfo?.screen,
        location: deviceInfo?.location,
        ip,
      },
    });

    console.log("========== SAVED USER ==========");
    console.log(JSON.stringify(user, null, 2));

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const tokenId = uuidv4();

    const token = generateToken(user._id, user.role, tokenId);

    await Session.updateMany(
      { user: user._id },
      { isCurrent: false }
    );

    const { browser, platform } = parseUserAgent(req.headers["user-agent"]);

    await Session.create({
      user: user._id,
      tokenId,
      device: platform,
      browser,
      platform,
      ip:
        req.headers["x-forwarded-for"]?.split(",")[0] ||
        req.socket.remoteAddress,
      location: "Unknown",
      isCurrent: true,
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};