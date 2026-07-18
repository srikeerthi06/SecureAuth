import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";

import { analyzeRisk } from "../services/riskService";
import { getDeviceInfo } from "../utils/deviceFingerprint";
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [risk, setRisk] = useState("");
const [loading, setLoading] = useState(false);

 const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);

  try {
    const deviceInfo = await getDeviceInfo();

    const { data } = await analyzeRisk({
      email,
      deviceInfo,
    });

    setRisk(data.risk);

    setTimeout(() => {
  if (data.risk === "LOW") {
    navigate("/login/passkey", {
      state: {
        email,
        risk: data.risk,
      },
    });

  } else if (data.risk === "MEDIUM") {
    navigate("/login/otp", {
      state: {
        email,
        risk: data.risk,
      },
    });

  } else {
      // For high risk, route to security testing page for additional checks
      navigate("/security-test", { state: { email, risk: data.risk } });
  }
}, 2000);

  } catch (error) {
    alert(error.response?.data?.message || "Risk Analysis Failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Enter your email to continue"
    >
    <form onSubmit={handleSubmit}>
  <Input
    name="email"
    type="email"
    placeholder="Email Address"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

  <Button type="submit" disabled={loading}>
    {loading ? "Analyzing..." : "Continue"}
  </Button>

  <div className="mt-4 text-center">
    <button className="text-sm text-gray-300 underline" onClick={() => navigate('/recover')}>Lost device? Recover account</button>
  </div>

  {risk && (
  <div
    className={`mt-4 p-4 rounded-lg text-center ${
      risk === "LOW"
        ? "bg-green-100 border border-green-500 text-green-700"
        : "bg-red-100 border border-red-500 text-red-700"
    }`}
  >
    <h3 className="font-bold text-lg">
      {risk === "LOW"
        ? "🟢 Low Risk Login"
        : "🔴 High Risk Login"}
    </h3>

    <p className="mt-1">
      {risk === "LOW"
        ? "You will continue with Passkey Authentication."
        : "OTP verification is required before Passkey Authentication."}
    </p>
  </div>
)}
</form>

      <p className="text-center text-gray-400 mt-6">
        Don't have an account?

        <Link
          className="text-blue-400 ml-2"
          to="/register"
        >
          Register
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;