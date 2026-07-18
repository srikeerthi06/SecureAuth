import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

console.log("Recovery API called");

export const setupRecoveryQuestions = async (req, res) => {
  try {
    console.log("========== RECOVERY API CALLED ==========");

    console.log("Authenticated User:", req.user);

    const { questions } = req.body;

    console.log("Questions Received:", questions);

    if (!questions || questions.length !== 3) {
      return res.status(400).json({
        success: false,
        message: "Exactly 3 recovery questions are required.",
      });
    }

    // Use _id instead of id
    const user = await User.findById(req.user._id);

    console.log("User From Database:", user.email);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const hashedQuestions = [];

    for (const q of questions) {
      const answerHash = await bcrypt.hash(
        q.answer.trim().toLowerCase(),
        10
      );

      hashedQuestions.push({
        question: q.question,
        answerHash,
      });
    }

    console.log("Hashed Questions:", hashedQuestions);

    user.recoveryQuestions = hashedQuestions;

    console.log("Before Save:", user.recoveryQuestions);

    await user.save();

    const updatedUser = await User.findById(req.user._id).lean();

    console.log("Saved User:", JSON.stringify(updatedUser, null, 2));

    return res.json({
      success: true,
      message: "Recovery questions saved successfully.",
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Public: return the recovery questions (without answers) for a given email
export const getRecoveryQuestions = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).lean();

    if (!user || !user.recoveryQuestions || user.recoveryQuestions.length === 0) {
      return res.status(404).json({ success: false, message: "No recovery questions found for this email" });
    }

    const questions = user.recoveryQuestions.map((q) => ({ question: q.question }));

    return res.json({ success: true, questions });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

// Public: verify recovery answers and return a login token if valid
export const verifyRecoveryQuestions = async (req, res) => {
  try {
    const { email, answers } = req.body;

    if (!email || !answers || answers.length === 0) {
      return res.status(400).json({ success: false, message: "Email and answers are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user || !user.recoveryQuestions || user.recoveryQuestions.length === 0) {
      return res.status(404).json({ success: false, message: "Recovery information not found" });
    }

    // Map stored questions by question text for lookup
    const stored = {};
    for (const q of user.recoveryQuestions) {
      stored[q.question] = q.answerHash;
    }

    // Ensure all provided answers match stored hashes
    for (const a of answers) {
      const expectedHash = stored[a.question];

      if (!expectedHash) {
        return res.status(400).json({ success: false, message: `Unknown question: ${a.question}` });
      }

      const match = await bcrypt.compare(a.answer.trim().toLowerCase(), expectedHash);

      if (!match) {
        return res.status(401).json({ success: false, message: "Recovery answers do not match" });
      }
    }

    // All answers matched — issue JWT token
    const token = generateToken(user._id);

    return res.json({ success: true, token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};