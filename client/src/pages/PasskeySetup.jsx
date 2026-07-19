import { startRegistration } from "@simplewebauthn/browser";
import { useLocation, useNavigate } from "react-router-dom";
import { getRegistrationOptions, verifyRegistration } from "../services/passkeyService";
import { useState } from "react";

function PasskeySetup() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegisterPasskey = async () => {
    setLoading(true);
    setError("");

    try {
      if (!email) {
        alert("No registered email found. Please register again.");
        navigate("/register");
        return;
      }

      console.log("Step 1: Requesting registration options from server...");
      const { data: options } = await getRegistrationOptions(email);

      console.log("Step 2: Received registration options:", options);

      if (!options || !options.challenge) {
        throw new Error("Invalid registration options: missing challenge");
      }

      console.log("Step 3: Starting WebAuthn registration...");
      console.log("  - rpID:", options.rp?.id);
      console.log("  - origin:", window.location.origin);

      // Validate options before calling startRegistration
      if (!options.rp || !options.user || !options.challenge) {
        throw new Error(
          "Invalid options: missing rp, user, or challenge"
        );
      }

      console.log("Step 4: Prompting for authenticator - This may take a moment...");
      const attResp = await startRegistration({ optionsJSON: options });

      console.log("Step 5: Received attestation response");

      if (!attResp) {
        throw new Error("No attestation response received");
      }

      console.log("Step 6: Verifying registration on server...");
      const verifyResp = await verifyRegistration({
        email,
        response: attResp,
        origin: window.location.origin,  // Send client's actual origin
      });

      console.log("Step 7: Verification successful");

      if (!verifyResp.data || !verifyResp.data.token) {
        throw new Error("No token received after passkey registration");
      }

      localStorage.setItem("token", verifyResp.data.token);
      alert("✓ Passkey registered successfully!");

      navigate("/recovery-setup", {
        state: {
          email,
        },
      });
    } catch (err) {
      console.error("Passkey registration error:", err);

      let errorMessage = err.message || "Unknown error occurred";

      if (err.name === "NotAllowedError") {
        errorMessage =
          "Authentication was cancelled or timed out. Please ensure:\n" +
          "• Windows Hello/Face ID/Fingerprint is enabled on your device\n" +
          "• You responded to the authenticator prompt\n" +
          "• The operation completed within 60 seconds\n\n" +
          "Try again and respond to the authenticator prompt when it appears.";
      } else if (err.name === "InvalidStateError") {
        errorMessage =
          "This authenticator is already registered. Please use a different authenticator or remove this one first.";
      } else if (err.name === "NotSupportedError") {
        errorMessage =
          "Your browser or device does not support WebAuthn. Please use a modern browser like Chrome, Edge, or Safari.";
      } else if (err.name === "SecurityError") {
        errorMessage =
          "Security error: The operation is not allowed by your browser. Make sure you're using HTTPS or localhost.";
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      }

      setError(errorMessage);
      alert("❌ Passkey Registration Failed:\n\n" + errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex justify-center items-center">
      <div className="bg-slate-900 rounded-2xl p-8 w-[420px] shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-2">Setup Passkey</h1>

        <p className="text-center text-gray-400 mb-6">
          Secure your account with a biometric or security key
        </p>

        {email && (
          <div className="mb-6">
            <p className="text-gray-400 text-sm">Email</p>
            <div className="bg-slate-800 text-white p-3 rounded-lg mt-1 text-center text-sm">
              {email}
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-900 text-red-200 text-sm border border-red-700">
            <p className="font-semibold mb-2">⚠️ Error:</p>
            <p className="whitespace-pre-wrap">{error}</p>
          </div>
        )}

        <button
          onClick={handleRegisterPasskey}
          disabled={loading || !email}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 rounded-lg transition font-semibold"
        >
          {loading ? "Setting up Passkey..." : "Register Passkey"}
        </button>

        <p className="text-center text-gray-400 text-xs mt-6">
          You'll be prompted to use Windows Hello, Face ID, fingerprint, or a security key.
          <br />
          The process should take less than 60 seconds.
        </p>
      </div>
    </div>
  );
}

export default PasskeySetup;