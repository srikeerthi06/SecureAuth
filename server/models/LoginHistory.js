import mongoose from "mongoose";

const loginHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    risk: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      required: true,
    },

    score: {
      type: Number,
      default: 0,
    },

    reasons: [
      {
        type: String,
      },
    ],

    status: {
      type: String,
      enum: ["SUCCESS", "OTP_REQUIRED", "BLOCKED"],
      required: true,
    },

    browser: String,

    platform: String,

    ip: String,

    fingerprint: String,

    location: {
      latitude: Number,
      longitude: Number,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("LoginHistory", loginHistorySchema);