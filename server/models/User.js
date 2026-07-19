import mongoose from "mongoose";


  const userSchema = new mongoose.Schema(
  {
    currentChallenge: {
      type: String,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    // ✅ Add these two fields here
    otp: {
      type: String,
      default: null,
    },

    otpExpiry: {
      type: Date,
      default: null,
    },
    trustedDevice: {
    fingerprint: String,
    browser: String,
    platform: String,
    language: String,
    timezone: String,
    screen: String,

    location: {
        latitude: Number,
        longitude: Number,
    },

    ip: String,

    createdAt: {
        type: Date,
        default: Date.now,
    },
},
    passkeys: {
      type: [
        {
          credentialID: String,
          publicKey: Buffer,
          counter: Number,
          transports: [String],
          deviceType: String,
          backedUp: Boolean,
        },
      ],
      default: [],
    },
    recoveryQuestions: [
  {
    question: {
      type: String,
      required: true,
    },

    answerHash: {
      type: String,
      required: true,
    },
  },
],  
  },
  {
    timestamps: true,
  }
);
    

const User = mongoose.model("User", userSchema);

export default User;