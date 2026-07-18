import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} from "@simplewebauthn/server";

import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { rpName, rpID, origin } from "../utils/passkeyConfig.js";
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

    const options = await generateRegistrationOptions({
      rpName,
      rpID,

      userID: new TextEncoder().encode(user._id.toString()),
      userName: user.email,

      attestationType: "none",

      authenticatorSelection: {
        residentKey: "preferred",
        userVerification: "preferred",
      },

      excludeCredentials: user.passkeys.map((passkey) => ({
        id: passkey.credentialID,
        transports: passkey.transports,
    })),
    });

    user.currentChallenge = options.challenge;
    await user.save();

    res.json(options);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const registerVerify = async (req, res) => {
  try {
    const { email, response } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

  console.log("Request Body:", req.body);
console.log("Response:", response);

const verification = await verifyRegistrationResponse({
  response,
  expectedChallenge: user.currentChallenge,
  expectedOrigin: origin,
  expectedRPID: rpID,
});

    const { verified, registrationInfo } = verification;

    if (verified && registrationInfo) {
      const {
        credential,
        credentialDeviceType,
        credentialBackedUp,
      } = registrationInfo;

      user.passkeys.push({
        credentialID: credential.id,
        publicKey:  Buffer.from(credential.publicKey),
        counter: credential.counter,
        transports: credential.transports || [],
        deviceType: credentialDeviceType,
        backedUp: credentialBackedUp,
      });

      user.currentChallenge = undefined;

      await user.save();

      const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      return res.json({
        success: verified,
        verified,
        token,
      });
    }

    return res.json({
      success: verified,
      verified,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const loginOptions = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user || user.passkeys.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No passkey registered",
      });
    }

    const options = await generateAuthenticationOptions({
      rpID,
      userVerification: "preferred",

      allowCredentials: user.passkeys.map((passkey) => ({
        id: passkey.credentialID,
        transports: passkey.transports,
      })),
    });

    user.currentChallenge = options.challenge;
    await user.save();

    res.json({
      success: true,
      options,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const loginVerify = async (req, res) => {
  try {
    const { email, response } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const passkey = user.passkeys.find(
      (p) => p.credentialID === response.id
    );

    if (!passkey) {
      return res.status(404).json({
        success: false,
        message: "Passkey not found",
      });
    }

    const verification = await verifyAuthenticationResponse({
      response,
      expectedChallenge: user.currentChallenge,
      expectedOrigin: origin,
      expectedRPID: rpID,

      credential: {
        id: passkey.credentialID,
        publicKey: passkey.publicKey,
        counter: passkey.counter,
      },
    });

    const { verified, authenticationInfo } = verification;

    if (verified) {
      passkey.counter = authenticationInfo.newCounter;
      user.currentChallenge = undefined;
      await user.save();

      const token = jwt.sign(
        {
          id: user._id,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "7d",
        }
      );

      return res.json({
        verified: true,
        token,
      });
    }

    return res.json({
      verified: false,
    });
  } catch (err) {
    console.error(err);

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