// Extract browser name from User-Agent
const getBrowserName = (userAgent = "") => {
  if (userAgent.includes("Edg")) return "Edge";
  if (userAgent.includes("Chrome")) return "Chrome";
  if (userAgent.includes("Firefox")) return "Firefox";
  if (userAgent.includes("Safari") && !userAgent.includes("Chrome"))
    return "Safari";
  return "Unknown";
};

// Calculate distance between two GPS coordinates (in KM)
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in KM

  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

export const calculateRisk = (
  trustedDevice,
  currentDevice,
  currentIP
) => {
  let score = 0;
  const reasons = [];

  if (!trustedDevice) {
    return {
      score: 100,
      level: "HIGH",
      reasons: ["No trusted device found"],
    };
  }

  // Device Fingerprint
  if (trustedDevice.fingerprint !== currentDevice.fingerprint) {
    score += 40;
    reasons.push("Unknown device");
  }

  // Browser
  const trustedBrowser = getBrowserName(trustedDevice.browser);
  const currentBrowser = getBrowserName(currentDevice.browser);

  if (trustedBrowser !== currentBrowser) {
    score += 10;
    reasons.push("Browser changed");
  }

  // Platform
  if (trustedDevice.platform !== currentDevice.platform) {
    score += 10;
    reasons.push("Platform changed");
  }

  // Timezone
  if (trustedDevice.timezone !== currentDevice.timezone) {
    score += 10;
    reasons.push("Timezone changed");
  }

  // IP
  if (trustedDevice.ip && trustedDevice.ip !== currentIP) {
    score += 20;
    reasons.push("IP changed");
  }

  // Location Distance
  if (
    trustedDevice.location &&
    currentDevice.location
  ) {
    const distance = calculateDistance(
      trustedDevice.location.latitude,
      trustedDevice.location.longitude,
      currentDevice.location.latitude,
      currentDevice.location.longitude
    );

    console.log("Distance:", distance.toFixed(2), "KM");

    if (distance > 100) {
      score += 20;
      reasons.push("Location changed");
    }
  }

  let level = "LOW";

  if (score >= 30) {
    level = "MEDIUM";
  }

  if (score >= 70) {
    level = "HIGH";
  }

  return {
    score,
    level,
    reasons,
  };
};