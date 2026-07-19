export const reverseGeocode = async (latitude, longitude) => {
  if (!latitude || !longitude) return "Unknown";

  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`;

    const response = await fetch(url, {
      headers: {
        "Accept-Language": "en",
        "User-Agent": "SecureAuth-App",
      },
    });

    const data = await response.json();
    const address = data.address || {};

    const city =
      address.city ||
      address.town ||
      address.village ||
      address.county ||
      address.state_district ||
      address.municipality ||
      address.state ||
      "";

    const country = address.country || "";

    if (city && country) return `${city}, ${country}`;
    if (country) return country;

    return "Unknown";
  } catch (err) {
    console.error("Reverse geocode error:", err);
    return "Unknown";
  }
};