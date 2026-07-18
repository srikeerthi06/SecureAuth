import api from "./api";

// ---------------- Registration ----------------

export const getRegistrationOptions = (email) =>
  api.post("/passkey/register/options", { email });

export const verifyRegistration = (data) =>
  api.post("/passkey/register/verify", data);

// ---------------- Authentication ----------------

export const getAuthenticationOptions = (email) =>
  api.post("/passkey/login/options", { email });

export const verifyAuthentication = (data) =>
  api.post("/passkey/login/verify", data);

export const listPasskeys = () => api.get("/passkey/list");

export const getSecurityAuthenticationOptions = () =>
  api.post("/passkey/security/options");

export const verifySecurityAuthentication = (data) =>
  api.post("/passkey/security/verify", data);