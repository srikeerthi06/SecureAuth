import { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { 
  Mail, 
  Lock, 
  ArrowLeft, 
  ShieldCheck, 
  Eye, 
  EyeOff,
  CheckCircle,
  AlertCircle,
  Globe,
  Clock
} from "lucide-react";

function ChangeEmail() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { data } = await api.post("/security/change-email", { currentPassword, newEmail });
      alert(data.message);
      navigate("/security");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0b0f] text-white flex items-center justify-center">
      
      {/* Background Elements */}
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
          Back to Security
        </Link>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Change Email</h1>
              <p className="text-slate-400 text-sm mt-0.5">Update your account email address</p>
            </div>
          </div>
        </div>

        {/* Main Card */}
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
                  type={showPassword ? "text" : "password"}
                  className="w-full bg-[#1a1b1f] text-white rounded-lg px-4 py-3 border border-white/10 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/20 transition-all duration-200 text-sm placeholder:text-slate-600"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter your current password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* New Email */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                New Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  className="w-full bg-[#1a1b1f] text-white rounded-lg px-4 py-3 border border-white/10 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/20 transition-all duration-200 text-sm placeholder:text-slate-600"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="Enter your new email address"
                  required
                />
              </div>
            </div>

            {/* Security Note */}
            <div className="flex items-start gap-2.5 p-3 bg-blue-500/5 border border-blue-500/10 rounded-lg mb-6">
              <ShieldCheck className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
              <p className="text-xs text-slate-400">
                <span className="text-blue-400 font-medium">Note:</span> You'll need to verify your new email address after changing it
              </p>
            </div>

            {/* Change Email Button */}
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
                  <span>Updating...</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  <span>Change Email</span>
                </>
              )}
            </button>
          </form>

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

export default ChangeEmail;