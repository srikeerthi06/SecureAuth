import { Link } from "react-router-dom";
import { 
  ShieldCheck, 
  Key, 
  History, 
  Shield, 
  Lock, 
  Mail, 
  Smartphone,
  ArrowRight,
  ChevronLeft,
  Award,
  Activity,
  Globe,
  Clock,
  Zap,
  CheckCircle,
  Lock as LockIcon
} from "lucide-react";

export default function SecurityCenter() {
  const cards = [
    {
      title: "Passkeys",
      description: "Manage your registered passkeys and devices.",
      icon: Key,
      path: "/passkeys",
      color: "blue"
    },
    {
      title: "Login History",
      description: "Review recent authentication events.",
      icon: History,
      path: "/login-history",
      color: "indigo"
    },
    {
      title: "Risk Analyzer",
      description: "See how SecureAuth adjusts authentication by risk.",
      icon: Shield,
      path: "/security-test",
      color: "purple"
    },
    {
      title: "Change Password",
      description: "Securely update your account password.",
      icon: Lock,
      path: "/security/change-password",
      color: "rose"
    },
    {
      title: "Change Email",
      description: "Change your account email address.",
      icon: Mail,
      path: "/security/change-email",
      color: "emerald"
    },
    {
      title: "Trusted Devices",
      description: "Manage trusted device access.",
      icon: Smartphone,
      path: "/trusted-devices",
      color: "cyan"
    },
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: "bg-blue-500/10 text-blue-400",
      indigo: "bg-indigo-500/10 text-indigo-400",
      purple: "bg-purple-500/10 text-purple-400",
      rose: "bg-rose-500/10 text-rose-400",
      emerald: "bg-emerald-500/10 text-emerald-400",
      cyan: "bg-cyan-500/10 text-cyan-400"
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-[#0a0b0f] text-white">
      
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 relative">
        
        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-2xl lg:text-3xl font-bold text-white">
                    Security <span className="text-blue-400">Center</span>
                  </h1>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-medium rounded-full border border-blue-500/20">
                    <Award className="w-3 h-3" />
                    Protected
                  </span>
                </div>
                <p className="text-slate-400 text-sm mt-1">
                  Manage passkeys, review login history, and configure security settings.
                </p>
              </div>
            </div>

            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-slate-300 transition-all duration-200 border border-white/5 hover:border-white/10 shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              <span>All systems secure</span>
            </div>
            <div className="w-px h-3 bg-white/5" />
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5" />
              <span>Last checked: Just now</span>
            </div>
            <div className="w-px h-3 bg-white/5" />
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5" />
              <span>Encrypted</span>
            </div>
          </div>
        </div>

        {/* Cards Grid - Fixed Alignment */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const colorClass = getColorClasses(card.color);
            
            return (
              <Link
                key={card.title}
                to={card.path}
                className="group block bg-[#111214] border border-white/5 rounded-xl p-5 transition-all duration-300 hover:bg-white/5 hover:border-white/10 hover:-translate-y-0.5 no-underline h-full"
                style={{ textDecoration: 'none' }}
              >
                <div className="flex flex-col h-full">
                  {/* Icon and Title Row */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-lg ${colorClass} flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors duration-200">
                      {card.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-400 leading-relaxed flex-1">
                    {card.description}
                  </p>
                  
                  {/* Action */}
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 transition-all duration-200 group-hover:gap-2">
                    <span>Access</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Security Status */}
        <div className="mt-8 p-4 bg-white/5 border border-white/5 rounded-xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium text-white">Protected</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-emerald-400">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>All security measures active</span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-blue-400" />
                Real-time monitoring
              </span>
              <span className="w-px h-3 bg-white/5" />
              <span className="flex items-center gap-1.5">
                <LockIcon className="w-3.5 h-3.5" />
                Encrypted
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-5 border-t border-white/5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>© 2026 SecureAuth. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-4">
              <span>v2.0</span>
              <span className="w-px h-3 bg-white/5" />
              <span className="flex items-center gap-1">
                <span className="w-1 h-1 bg-emerald-500 rounded-full" />
                Secure
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}