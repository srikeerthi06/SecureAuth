import { useLocation, useNavigate } from "react-router-dom";
import { startAuthentication } from "@simplewebauthn/browser";

import {
  getAuthenticationOptions,
  verifyAuthentication,
} from "../services/passkeyService";

function PasskeyLogin() {

  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const getCoordinates = () => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(null);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
        },
        () => resolve(null),
        { timeout: 5000 }
      );
    });
  };

  const handleLogin = async () => {
    try {
      console.log("Passkey Login Started");
      console.log("Email:", email);

      if (!email) {
        alert("Email not found. Please login again.");
        navigate("/login");
        return;
      }

      // 1. Get authentication options
      const { data } = await getAuthenticationOptions(email);
      console.log("Authentication Options:", data);
      console.log("Options JSON:", data.options);
      // 2. Open Windows Hello
      const authResp = await startAuthentication({
        optionsJSON: data.options,
      });

      // 3. Get device location (best-effort, falls back gracefully if denied)
      const coords = await getCoordinates();

      // 4. Verify authentication
      const verify = await verifyAuthentication({
        email,
        response: authResp,
        latitude: coords?.latitude,
        longitude: coords?.longitude,
      });

      console.log("Verify Response:", verify.data);

      if (!verify.data.token) {
        console.error("Backend did not return a token!");
        alert("No token received from backend");
        return;
      }

      localStorage.setItem("token", verify.data.token);

      console.log("Stored Token:", localStorage.getItem("token"));

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.message);
    }
  };

  const risk = location.state?.risk;

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="bg-slate-900 rounded-2xl p-8 w-[420px] shadow-lg">

        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Passkey Login
        </h1>

        <div className="mb-4">
          <p className="text-gray-400">Email</p>

          <div className="bg-slate-800 text-white p-3 rounded-lg mt-1">
            {email}
          </div>
        </div>

        <div
          className={`mb-6 p-3 rounded-lg text-center font-semibold ${
            risk === "LOW"
              ? "bg-green-600 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          Risk Level: {risk}
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition"
        >
          Login with Passkey
        </button>

      </div>
    </div>
  );
}

export default PasskeyLogin;