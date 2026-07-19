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
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Input
            name="email"
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <Button 
          type="submit" 
          disabled={loading}
          className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Analyzing security...</span>
            </div>
          ) : (
            "Continue"
          )}
        </Button>

        <div className="text-center pt-2">
          <button 
            type="button"
            className="text-xs text-zinc-400 hover:text-zinc-200 transition-colors" 
            onClick={() => navigate('/recover')}
          >
            Lost device? Recover account
          </button>
        </div>

        {risk && (
          <div
            className={`p-4 rounded-xl text-left border backdrop-blur-sm transition-all duration-300 ${
              risk === "LOW"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                : risk === "MEDIUM"
                ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                : "bg-rose-500/10 border-rose-500/30 text-rose-400"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm">
                {risk === "LOW" ? "🟢" : risk === "MEDIUM" ? "🟡" : "🔴"}
              </span>
              <h3 className="font-semibold text-sm tracking-wide uppercase">
                {risk === "LOW"
                  ? "Low Risk Detected"
                  : risk === "MEDIUM"
                  ? "Medium Risk Detected"
                  : "High Risk Detected"}
              </h3>
            </div>

            <p className="mt-1.5 text-xs opacity-90 leading-relaxed pl-6">
              {risk === "LOW"
                ? "Seamless Passkey Authentication active."
                : risk === "MEDIUM"
                ? "Two-Factor Authentication required (Email OTP + Passkey)."
                : "Additional verification required to secure your account."}
            </p>
          </div>
        )}
      </form>

      <div className="text-center mt-8 border-t border-zinc-800/60 pt-6">
        <p className="text-sm text-zinc-400">
          Don't have an account?
          <Link
            className="text-blue-400 ml-1.5 font-medium hover:text-blue-300 hover:underline transition-colors"
            to="/register"
          >
            Register
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default Login;