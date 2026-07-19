import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Session from "../models/Session.js";
import { v4 as uuidv4 } from "uuid";
import { parseUserAgent } from "../utils/parseUserAgent.js";
import { reverseGeocode } from "../utils/reverseGeocode.js";
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} from "@simplewebauthn/server";
import { rpName, rpID, origin } from "../utils/passkeyConfig.js";

console.log("✅ passkeyController.js LOADED");

export const registerOptions = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const excludeCredentials = (user.passkeys || [])
      .filter((passkey) => passkey && passkey.credentialID)
      .map((passkey) => ({
        id: passkey.credentialID,
        transports: passkey.transports || [],
      }));

    const options = await generateRegistrationOptions({
      rpName,
      rpID,
      userID: new TextEncoder().encode(user._id.toString()),
      userName: user.email,
      attestationType: "none",
      authenticatorSelection: {
        authenticatorAttachment: undefined,
        residentKey: "preferred",
        userVerification: "preferred",
      },
      excludeCredentials: excludeCredentials,
    });

    user.currentChallenge = options.challenge;
    await user.save();

    res.json(options);

  } catch (error) {
    console.error("Error generating registration options:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate registration options: " + error.message,
    });
  }
};

export const registerVerify = async (req, res) => {
  try {
    const { email, response, origin: clientOrigin } = req.body;

    console.log("=== Registration Verification Started ===");
    console.log("Email:", email);
    console.log("Response received:", !!response);
    console.log("Client Origin:", clientOrigin);

    if (!email || !response) {
      return res.status(400).json({
        success: false,
        message: "Email and response are required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!user.currentChallenge) {
      return res.status(400).json({
        success: false,
        message: "No registration challenge found. Please request registration options first.",
      });
    }

    if (!response.id || !response.rawId || !response.response) {
      console.error("Invalid response structure:", response);
      return res.status(400).json({
        success: false,
        message: "Invalid registration response structure",
      });
    }

    console.log("Request Body:", JSON.stringify({ email }, null, 2));
    console.log("Expected Challenge:", user.currentChallenge);

    const expectedOrigin = clientOrigin || origin;
    console.log("Expected Origin:", expectedOrigin);

    try {
      const verification = await verifyRegistrationResponse({
        response,
        expectedChallenge: user.currentChallenge,
        expectedOrigin: expectedOrigin,
        expectedRPID: rpID,
      });

      const { verified, registrationInfo } = verification;

      if (!verified) {
        console.log("Registration verification failed - verified flag is false");
        return res.status(400).json({
          success: false,
          verified: false,
          message: "Registration could not be verified",
        });
      }

      if (!registrationInfo) {
        console.error("No registration info returned from verification");
        return res.status(400).json({
          success: false,
          message: "No registration info returned",
        });
      }

      const { credential, credentialDeviceType, credentialBackedUp } =
        registrationInfo;

      if (!credential || !credential.id || !credential.publicKey) {
        console.error("Invalid credential in registration info:", credential);
        return res.status(400).json({
          success: false,
          message: "Invalid credential received",
        });
      }

      const credentialIDBase64 = Buffer.from(credential.id).toString("base64");

      user.passkeys.push({
        credentialID: credentialIDBase64,
        publicKey: Buffer.from(credential.publicKey),
        counter: credential.counter,
        transports: credential.transports || [],
        deviceType: credentialDeviceType,
        backedUp: credentialBackedUp,
      });

      user.currentChallenge = undefined;
      await user.save();

      console.log(
        "✅ Passkey registered successfully for user:",
        user.email
      );

      // ===== JWT + SESSION =====
      const tokenId = uuidv4();

      const token = jwt.sign(
        {
          id: user._id,
          role: user.role,
          tokenId,
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      await Session.updateMany({ user: user._id }, { isCurrent: false });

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

      return res.json({
        success: true,
        verified: true,
        token,
        message: "Passkey registered successfully",
      });
    } catch (verificationError) {
      console.error("Verification error:", verificationError);
      return res.status(400).json({
        success: false,
        message: "Verification failed: " + verificationError.message,
      });
    }
  } catch (error) {
    console.error("Error in registerVerify:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to verify registration: " + error.message,
    });
  }
};

export const loginOptions = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const user = await User.findOne({ email });

    if (!user || !user.passkeys || user.passkeys.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No passkey registered for this user",
      });
    }

    const allowCredentials = (user.passkeys || [])
      .filter((passkey) => passkey && passkey.credentialID)
      .map((passkey) => ({
        id: passkey.credentialID,
        transports: passkey.transports || [],
      }));

    const options = await generateAuthenticationOptions({
      rpID,
      userVerification: "preferred",
      allowCredentials: allowCredentials,
    });

    user.currentChallenge = options.challenge;
    await user.save();

    res.json({
      success: true,
      options,
    });

  } catch (err) {
    console.error("Error generating authentication options:", err);

    res.status(500).json({
      success: false,
      message: "Failed to generate authentication options: " + err.message,
    });
  }
};

export const loginVerify = async (req, res) => {
  try {
    const { email, response, origin: clientOrigin, latitude, longitude } = req.body;

    if (!email || !response) {
      return res.status(400).json({
        success: false,
        message: "Email and response are required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!user.currentChallenge) {
      return res.status(400).json({
        success: false,
        message:
          "No authentication challenge found. Please request authentication options first.",
      });
    }

    const responseCredIdBase64 = Buffer.from(response.id).toString("base64");

    const passkey = user.passkeys.find(
      (p) => p.credentialID === responseCredIdBase64
    );

    if (!passkey) {
      return res.status(404).json({
        success: false,
        message: "Passkey not found for this credential",
      });
    }

    const credentialIdBuffer = Buffer.from(
      passkey.credentialID,
      "base64"
    );

    const expectedOrigin = clientOrigin || origin;

    const verification = await verifyAuthenticationResponse({
      response,
      expectedChallenge: user.currentChallenge,
      expectedOrigin,
      expectedRPID: rpID,
      credential: {
        id: credentialIdBuffer,
        publicKey: passkey.publicKey,
        counter: passkey.counter,
      },
    });

    const { verified, authenticationInfo } = verification;

    if (!verified || !authenticationInfo) {
      return res.status(400).json({
        success: false,
        message: "Authentication could not be verified",
      });
    }

    passkey.counter = authenticationInfo.newCounter;
    user.currentChallenge = undefined;
    await user.save();

    console.log("==================================");
    console.log("LOGIN SUCCESS");
    console.log("Email :", user.email);
    console.log("Role  :", user.role);
    console.log("==================================");

    // ===== JWT + SESSION =====
    const tokenId = uuidv4();

    const token = jwt.sign(
      {
        id: user._id.toString(),
        role: user.role,
        tokenId,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    await Session.updateMany({ user: user._id }, { isCurrent: false });

    const { browser, platform } = parseUserAgent(req.headers["user-agent"]);
    const location = await reverseGeocode(latitude, longitude);

    await Session.create({
      user: user._id,
      tokenId,
      device: platform,
      browser,
      platform,
      ip:
        req.headers["x-forwarded-for"]?.split(",")[0] ||
        req.socket.remoteAddress,
      location,
      isCurrent: true,
    });

    console.log("Generated Token:", token);

    return res.json({
      success: true,
      verified: true,
      token,
    });
  } catch (err) {
    console.error("Error verifying authentication:", err);

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const listPasskeys = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const passkeys = user.passkeys.map((passkey) => ({
      id: passkey.credentialID,
      deviceType: passkey.deviceType || "Unknown",
      backedUp: passkey.backedUp,
      transports: passkey.transports || [],
      counter: passkey.counter,
    }));

    return res.json({
      success: true,
      passkeys,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getSecurityAuthenticationOptions = async (req, res) => {
  try {
    res.json({ success: true, options: null });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

export const verifySecurityAuthentication = async (req, res) => {
  try {
    res.json({ success: true, verified: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};