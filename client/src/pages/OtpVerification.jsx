import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { sendOtp, verifyOtp } from "../services/otpService";

function OtpVerification() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;
  const risk = location.state?.risk;

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      await sendOtp(email);
      setOtpSent(true);
      alert("✓ OTP sent to your email. Check your backend terminal for the code.");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      const { data } = await verifyOtp(email, otp);

      if (data.verified) {
        alert("✓ OTP Verified Successfully!");
        
        // For medium risk, proceed to passkey verification
        setTimeout(() => {
          navigate("/login/passkey", {
            state: {
              email,
              risk,
              otpVerified: true,
            },
          });
        }, 1000);
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="bg-slate-900 rounded-2xl p-8 w-[420px] shadow-lg">
        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Email Verification
        </h1>
        
        <p className="text-center text-gray-400 mb-6">
          Step 1 of 2: Verify your email with OTP
        </p>

        {/* Risk Level Badge */}
        <div className="mb-6 p-3 rounded-lg text-center font-semibold bg-yellow-600 text-white">
          🟡 Medium Risk - Two-Factor Required
        </div>

        {/* Email Display */}
        <div className="mb-4">
          <p className="text-gray-400 text-sm">Email Address</p>
          <div className="bg-slate-800 text-white p-3 rounded-lg mt-1 text-center">
            {email}
          </div>
        </div>

        {/* OTP Input Section */}
        {!otpSent ? (
          <button
            onClick={handleSendOtp}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-lg transition font-semibold"
          >
            {loading ? "Sending..." : "Send OTP to Email"}
          </button>
        ) : (
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.toUpperCase())}
              maxLength="6"
              className="w-full bg-slate-800 text-white p-3 rounded-lg border border-slate-700 text-center text-lg tracking-widest focus:border-blue-500 outline-none"
            />

            <button
              onClick={handleVerifyOtp}
              disabled={loading || otp.length !== 6}
              className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white py-3 rounded-lg transition font-semibold"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              onClick={handleSendOtp}
              disabled={loading}
              className="w-full text-blue-400 hover:text-blue-300 text-sm py-2 transition"
            >
              Resend OTP
            </button>
          </div>
        )}

        {/* Next Step Info */}
        <p className="text-center text-gray-400 text-xs mt-6 pt-4 border-t border-slate-700">
          After OTP verification, you'll complete authentication with your Passkey (Step 2 of 2)
        </p>
      </div>
    </div>
  );
}

export default OtpVerification;