import FingerprintJS from "@fingerprintjs/fingerprintjs";

// Detect browser name
const getBrowserName = () => {
  const ua = navigator.userAgent;

  if (ua.includes("Edg")) return "Edge";
  if (ua.includes("Chrome")) return "Chrome";
  if (ua.includes("Firefox")) return "Firefox";
  if (ua.includes("Safari")) return "Safari";
  if (ua.includes("Opera") || ua.includes("OPR")) return "Opera";

  return "Unknown";
};

export const getDeviceInfo = async () => {
  // Initialize FingerprintJS
  const fp = await FingerprintJS.load();

  // Get visitor fingerprint
  const result = await fp.get();

  // Get location (requires user permission)
  const location = await new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => resolve(null)
    );
  });

  return {
    fingerprint: result.visitorId,
    browser: getBrowserName(), // ✅ Only browser name
    language: navigator.language,
    platform: navigator.platform,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    screen: `${window.screen.width}x${window.screen.height}`,
    location,
  };
};