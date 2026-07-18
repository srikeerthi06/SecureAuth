import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { sendOtp, verifyOtp } from "../services/otpService";

function OtpVerification() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;
  const risk = location.state?.risk;

  const [otp, setOtp] = useState("");

  const handleSendOtp = async () => {
    try {
      await sendOtp(email);
      alert("OTP generated. Check your backend terminal.");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const { data } = await verifyOtp(email, otp);

      if (data.verified) {
        alert("OTP Verified!");

        navigate("/login/passkey", {
          state: {
            email,
            risk,
          },
        });
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>OTP Verification</h2>

      <p>Email: {email}</p>
      <p>Risk Level: {risk}</p>

      <button onClick={handleSendOtp}>
        Send OTP
      </button>

      <br /><br />

      <input
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <br /><br />

      <button onClick={handleVerifyOtp}>
        Verify OTP
      </button>
    </div>
  );
}

export default OtpVerification;