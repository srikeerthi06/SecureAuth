// Extracts a clean, human-readable browser name and OS name from a raw user-agent string
export const parseUserAgent = (userAgent = "") => {
  let browser = "Unknown Browser";
  let platform = "Unknown Platform";

  // Browser detection (order matters — Edge/Chrome overlap)
  if (/Edg\//.test(userAgent)) {
    browser = "Edge";
  } else if (/OPR\//.test(userAgent)) {
    browser = "Opera";
  } else if (/Chrome\//.test(userAgent)) {
    browser = "Chrome";
  } else if (/Firefox\//.test(userAgent)) {
    browser = "Firefox";
  } else if (/Safari\//.test(userAgent) && !/Chrome/.test(userAgent)) {
    browser = "Safari";
  }

  // Platform / OS detection
  if (/Windows NT/.test(userAgent)) {
    platform = "Windows";
  } else if (/Mac OS X/.test(userAgent)) {
    platform = "macOS";
  } else if (/Android/.test(userAgent)) {
    platform = "Android";
  } else if (/iPhone|iPad|iOS/.test(userAgent)) {
    platform = "iOS";
  } else if (/Linux/.test(userAgent)) {
    platform = "Linux";
  }

  return { browser, platform };
};