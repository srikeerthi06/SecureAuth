import FingerprintJS from "@fingerprintjs/fingerprintjs";
import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  getSecurityAuthenticationOptions,
  verifySecurityAuthentication,
} from "../services/passkeyService";
import { startAuthentication } from "@simplewebauthn/browser";
import { 
  Lock, 
  ArrowLeft,
  Fingerprint,
  Shield,
  Eye,
  EyeOff,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [risk, setRisk] = useState(null);
  const [actionLogId, setActionLogId] = useState("");
  const [nextStep, setNextStep] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("token");
      
      const fp = await FingerprintJS.load();
      const result = await fp.get();
      const fingerprint = result.visitorId;
      const browser = navigator.userAgent;
      const platform = navigator.platform;
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const location = "Unknown";

      const res = await axios.post(
        "http://localhost:5000/api/security/change-password/initiate",
        {
          currentPassword,
          newPassword,
          fingerprint,
          browser,
          platform,
          timezone,
          location,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRisk(res.data.risk);
      setActionLogId(res.data.actionLogId);
      setNextStep(res.data.nextStep);
      setIsSubmitting(false);
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Something went wrong. Check the console.");
      setIsSubmitting(false);
    }
  };

  const verifyPasskey = async () => {
    setIsVerifying(true);
    try {
      const { data } = await getSecurityAuthenticationOptions();
      const authResp = await startAuthentication(data.options);
      const verify = await verifySecurityAuthentication({
        response: authResp,
      });

      if (!verify.data.verified) {
        alert("Passkey verification failed");
        setIsVerifying(false);
        return;
      }

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/security/complete",
        {
          actionLogId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const change = await axios.post(
        "http://localhost:5000/api/security/change-password",
        {
          currentPassword,
          newPassword,
          actionLogId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(change.data.message);
      setIsVerifying(false);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.message);
      setIsVerifying(false);
    }
  };

  const getRiskColor = (level) => {
    switch(level) {
      case "LOW": return "text-emerald-400";
      case "MEDIUM": return "text-amber-400";
      case "HIGH": return "text-rose-400";
      default: return "text-slate-400";
    }
  };

  const getRiskBg = (level) => {
    switch(level) {
      case "LOW": return "bg-emerald-500/10 border-emerald-500/20";
      case "MEDIUM": return "bg-amber-500/10 border-amber-500/20";
      case "HIGH": return "bg-rose-500/10 border-rose-500/20";
      default: return "bg-white/5 border-white/5";
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0b0f] text-white flex items-center justify-center">
      
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-lg mx-4 relative">
        
        {/* Back Button */}
        <Link 
          to="/security-center" 
          className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors duration-200 mb-4 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white">Change Password</h1>
          <p className="text-slate-400 text-sm mt-1">Update your account password</p>
        </div>

        {/* Main Container */}
        <div className="bg-[#111214] border border-white/5 rounded-xl p-8">
          
          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Current Password */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  className="w-full bg-[#1a1b1f] text-white rounded-lg px-4 py-3 border border-white/10 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/20 transition-all duration-200 text-sm placeholder:text-slate-600"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter your current password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  className="w-full bg-[#1a1b1f] text-white rounded-lg px-4 py-3 border border-white/10 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/20 transition-all duration-200 text-sm placeholder:text-slate-600"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter your new password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Continue Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full flex items-center justify-center gap-2 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-sm font-medium text-white transition-all duration-200 ${
                isSubmitting ? "opacity-70 cursor-not-allowed" : "hover:shadow-lg hover:shadow-blue-500/25"
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <span>Continue</span>
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Risk Analysis Result */}
          {risk && (
            <div className={`mt-6 p-4 rounded-lg border ${getRiskBg(risk.level)}`}>
              <div className="flex items-center gap-3">
                <Shield className={`w-5 h-5 ${getRiskColor(risk.level)} shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white">Risk Analysis</span>
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getRiskBg(risk.level)} ${getRiskColor(risk.level)}`}>
                      {risk.level}
                    </span>
                  </div>
                  <div className="mt-2 flex gap-3">
                    <div className="flex-1 bg-white/5 rounded-lg px-3 py-2">
                      <p className="text-[10px] text-slate-500">Score</p>
                      <p className="text-base font-bold text-white">{risk.score}</p>
                    </div>
                    <div className="flex-1 bg-white/5 rounded-lg px-3 py-2">
                      <p className="text-[10px] text-slate-500">Next Step</p>
                      <p className="text-sm font-medium text-white truncate">{nextStep.join(", ")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Passkey Verification */}
          {nextStep.includes("PASSKEY") && (
            <div className="mt-4">
              <button
                onClick={verifyPasskey}
                disabled={isVerifying}
                className={`w-full flex items-center justify-center gap-2 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-sm font-medium text-white transition-all duration-200 ${
                  isVerifying ? "opacity-70 cursor-not-allowed" : "hover:shadow-lg hover:shadow-emerald-500/25"
                }`}
              >
                {isVerifying ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <Fingerprint className="w-4 h-4" />
                    <span>Verify with Passkey</span>
                  </>
                )}
              </button>
              <p className="text-xs text-slate-500 text-center mt-2">
                Use biometrics or security key to verify your identity
              </p>
            </div>
          )}

          {/* Security Status */}
          <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                <span>Secure</span>
              </div>
              <span className="text-slate-600">|</span>
              <span>Encrypted</span>
            </div>
            <span>Session active</span>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-slate-600">
          © 2026 SecureAuth. All rights reserved.
        </div>

      </div>
    </div>
  );
}

export default ChangePassword;