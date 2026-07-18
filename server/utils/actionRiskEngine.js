import { calculateRisk } from "./riskEngine.js";

export const calculateActionRisk = async ({
  user,
  deviceInfo,
  action,
}) => {

  // Calculate login risk first
  const loginRisk = calculateRisk(
    user.trustedDevice,
    deviceInfo,
    deviceInfo.ip
  );

  let score = loginRisk.score;
  const reasons = [...loginRisk.reasons];

  // Add extra score for sensitive actions
  switch (action) {
    case "DELETE_ACCOUNT":
      score += 30;
      reasons.push("Delete Account Attempt");
      break;

    case "RESET_PASSKEY":
      score += 25;
      reasons.push("Reset Passkey");
      break;

    case "CHANGE_PASSWORD":
      score += 15;
      reasons.push("Change Password");
      break;

    case "CHANGE_EMAIL":
      score += 15;
      reasons.push("Change Email");
      break;

    case "REMOVE_TRUSTED_DEVICE":
      score += 10;
      reasons.push("Remove Trusted Device");
      break;

    default:
      break;
  }

  let level = "LOW";

  if (score >= 90) {
    level = "CRITICAL";
  } else if (score >= 70) {
    level = "HIGH";
  } else if (score >= 40) {
    level = "MEDIUM";
  }

  return {
    score,
    level,
    reasons,
  };
};  