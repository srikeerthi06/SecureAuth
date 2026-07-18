import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, deviceInfo } = req.body;
    console.log("========== REGISTER REQUEST ==========");
    console.log(req.body);
    console.log("Device Info:", deviceInfo);
    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const ip =
  req.headers["x-forwarded-for"]?.split(",")[0] ||
  req.socket.remoteAddress;
    // Save user
    const user = await User.create({
  name,
  email,
  password: hashedPassword,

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

    // Check email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Generate JWT
    const token = generateToken(user._id);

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