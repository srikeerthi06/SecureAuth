export const rpName = "SecureAuth";

// For localhost development: use just 'localhost' without port
// rpID must match the hostname (not including port)
export const rpID = "localhost";

// Origin must include the protocol and can include port
// This is what the browser will check against
export const origin = process.env.FRONTEND_ORIGIN || "http://localhost:5174";

console.log("WebAuthn Configuration:");
console.log("  rpName:", rpName);
console.log("  rpID:", rpID);
console.log("  origin:", origin);