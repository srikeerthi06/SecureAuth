import api from "./api";

export const analyzeRisk = (data) => {
  return api.post("/risk/analyze", data);
};