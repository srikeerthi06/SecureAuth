import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getDashboard } from "../services/dashboardService";
import { getLocationName } from "../utils/getLocationName";
import { 
  ShieldCheck, 
  Smartphone, 
  Fingerprint, 
  Key, 
  History, 
  LogOut, 
  ShieldAlert, 
  UserCheck,
  Globe,
  Clock,
  ChevronRight,
  Zap,
  Award,
  Activity,
  LayoutDashboard,
  Bell,
  Settings,
  User,
  Calendar,
  MapPin,
  Monitor,
  Cpu,
  Sparkles,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  AlertCircle,
  BarChart3,
  Users,
  Database,
  HelpCircle,
  RefreshCw,
  Download,
  Filter,
  Search,
  MoreVertical
} from "lucide-react";

function getRoleFromToken() {
  try {
    const token = localStorage.getItem("token");
    if (!token) return null;
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role || null;
  } catch (err) {
    return null;
  }
}

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const [locations, setLocations] = useState({});
  const [resolvingLocations, setResolvingLocations] = useState(true);
  const role = getRoleFromToken();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await getDashboard();
        setDashboard(res.data.dashboard);
        setIsLoading(false);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Unable to load dashboard.");
        setIsLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  useEffect(() => {
    if (!dashboard) return;
    
    const loadLocations = async () => {
      setResolvingLocations(true);
      const locationMap = {};
      const locationPromises = dashboard.recentActivity.map(async (item) => {
        if (item.location?.latitude && item.location?.longitude) {
          const place = await getLocationName(
            item.location.latitude,
            item.location.longitude
          );
          locationMap[item._id] = `${place.city}, ${place.country}`;
        }
      });
      
      await Promise.all(locationPromises);
      setLocations(locationMap);
      setResolvingLocations(false);
    };
    loadLocations();
  }, [dashboard]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getRelativeTime = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (error) {
    return (
      <div className="min-h-screen bg-[#0a0b0f] flex justify-center items-center p-4">
        <div className="bg-[#111214] border border-red-500/20 rounded-2xl p-10 max-w-md text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="w-20 h-20 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">System Error</h2>
          <p className="text-slate-400 text-sm leading-relaxed">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-8 bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-xl text-sm font-medium transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0b0f] flex justify-center items-center">
        <div className="flex flex-col items-center gap-6 animate-in fade-in duration-500">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-blue-500 animate-pulse" />
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-white font-medium text-lg">Loading Dashboard</h3>
            <p className="text-slate-400 text-sm mt-1">Please wait while we fetch your data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!dashboard) return null;

  const metrics = [
    { 
      title: "Trusted Devices", 
      value: dashboard.security.trustedDevices, 
      subtext: "Active endpoints", 
      icon: Smartphone, 
      color: "blue",
      change: "+2.4%",
      trend: "up"
    },
    { 
      title: "Total Logins", 
      value: dashboard.security.totalLogins, 
      subtext: "Lifetime sessions", 
      icon: History, 
      color: "indigo",
      change: "+8.5%",
      trend: "up"
    },
    { 
      title: "Passkey Status", 
      value: dashboard.security.passkeyEnabled ? "Active" : "Inactive", 
      subtext: "Biometric security", 
      icon: Fingerprint, 
      color: dashboard.security.passkeyEnabled ? "emerald" : "slate",
      change: dashboard.security.passkeyEnabled ? "+12%" : "0%",
      trend: dashboard.security.passkeyEnabled ? "up" : "down"
    },
    { 
      title: "OTP Channel", 
      value: dashboard.security.otpEnabled ? "Active" : "Inactive", 
      subtext: "Two-factor backup", 
      icon: Key, 
      color: dashboard.security.otpEnabled ? "purple" : "slate",
      change: dashboard.security.otpEnabled ? "+5%" : "0%",
      trend: dashboard.security.otpEnabled ? "up" : "down"
    },
    { 
      title: "Last Session", 
      value: dashboard.security.lastLogin ? new Date(dashboard.security.lastLogin).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : "None", 
      subtext: dashboard.security.lastLogin ? getRelativeTime(dashboard.security.lastLogin) : "No activity", 
      icon: UserCheck, 
      color: "cyan",
      change: "Active",
      trend: "up"
    },
  ];

  const riskCounts = dashboard.recentActivity.reduce((acc, item) => {
    acc[item.risk] = (acc[item.risk] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#0a0b0f] text-white font-sans antialiased">
      
      {/* ===== TOP NAVIGATION ===== */}
      <header className="sticky top-0 z-50 bg-[#0a0b0f]/80 backdrop-blur-2xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="relative group">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25 transition-transform duration-300 group-hover:scale-110">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#0a0b0f] animate-pulse" />
              </div>
              <div>
                <span className="text-lg font-bold text-white">Secure<span className="text-blue-400">Auth</span></span>
                <span className="ml-2 text-[10px] text-slate-500 bg-white/5 px-2 py-0.5 rounded-full border border-white/5 font-medium">Dashboard</span>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              {[
                { id: "overview", label: "Overview", icon: LayoutDashboard },
                { id: "analytics", label: "Analytics", icon: BarChart3 },
                { id: "users", label: "Users", icon: Users },
                { id: "activity", label: "Activity", icon: Activity },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/5 hover:text-white ${
                      item.id === "overview" 
                        ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" 
                        : "text-slate-400"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/5 rounded-xl transition-all duration-200 border border-white/5 hover:border-white/10 group">
                <RefreshCw className="w-4.5 h-4.5 text-slate-400 group-hover:text-blue-400 transition-colors" />
              </button>
              <button className="relative p-2 hover:bg-white/5 rounded-xl transition-all duration-200 border border-white/5 hover:border-white/10 group">
                <Bell className="w-4.5 h-4.5 text-slate-400 group-hover:text-white transition-colors" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-[#0a0b0f] animate-pulse" />
              </button>
              <button className="p-2 hover:bg-white/5 rounded-xl transition-all duration-200 border border-white/5 hover:border-white/10 group">
                <Settings className="w-4.5 h-4.5 text-slate-400 group-hover:text-white transition-colors" />
              </button>
              <div className="w-px h-6 bg-white/5 mx-1" />
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-transform duration-300 hover:scale-110">
                  {dashboard.user.name.charAt(0).toUpperCase()}
                </div>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-sm font-medium rounded-xl transition-all duration-200 border border-rose-500/20 hover:border-rose-500/30 hover:-translate-y-0.5"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8 space-y-8">
        
        {/* User Greeting with Animation */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-white">
                Welcome back, <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">{dashboard.user.name}</span>
              </h1>
              <span className="text-2xl animate-bounce">👋</span>
              {role === "admin" && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold tracking-widest rounded-full border border-blue-500/20 animate-in fade-in duration-500">
                  <Award className="w-3 h-3" />
                  Administrator
                </span>
              )}
            </div>
            <div className="mt-1 flex items-center gap-3 flex-wrap">
              <p className="text-sm text-slate-400 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-400" />
                System <span className="text-emerald-400 font-medium">Operational</span>
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse ml-1" />
              </p>
              <span className="hidden sm:inline w-px h-4 bg-white/5" />
              <p className="text-sm text-slate-500 flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                Last login: {dashboard.security.lastLogin ? new Date(dashboard.security.lastLogin).toLocaleString() : 'Never'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-4 duration-500 delay-100">

  <Link
    to="/security"
    className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium text-slate-300 transition-all duration-200 border border-white/5 hover:border-white/10 hover:-translate-y-0.5"
  >
    <ShieldCheck className="w-4 h-4 text-blue-400" />
    Security Center
  </Link>

  <Link
    to="/sessions"
    className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium text-slate-300 transition-all duration-200 border border-white/5 hover:border-white/10 hover:-translate-y-0.5"
  >
    <Monitor className="w-4 h-4 text-blue-400" />
    Sessions
  </Link>

  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-xl text-sm font-medium text-white transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5">
    <Sparkles className="w-4 h-4" />
    Profile
  </button>

</div>
</div>

        {/* Stats Grid with Staggered Animations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            const colorMap = {
              blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
              indigo: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
              emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
              purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
              cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
              slate: "bg-white/5 text-slate-400 border-white/5",
              rose: "bg-rose-500/10 text-rose-400 border-rose-500/20"
            };
            const trendColors = metric.trend === "up" ? "text-emerald-400" : "text-rose-400";
            
            return (
              <div 
                key={idx}
                className="group bg-white/5 border border-white/5 rounded-xl p-5 transition-all duration-300 hover:bg-white/10 hover:border-blue-500/20 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/5 animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider truncate">
                      {metric.title}
                    </p>
                    <p className={`mt-2 text-2xl font-bold tracking-tight transition-colors duration-300 ${
                      typeof metric.value === 'string' && metric.value === 'Active' ? 'text-emerald-400' :
                      typeof metric.value === 'string' && metric.value === 'Inactive' ? 'text-slate-500' :
                      'text-white group-hover:text-blue-400'
                    }`}>
                      {metric.value}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {metric.subtext}
                      </p>
                      {metric.change && metric.change !== 'Active' && (
                        <p className={`text-xs font-medium flex items-center gap-0.5 ${trendColors}`}>
                          {metric.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {metric.change}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className={`p-2.5 rounded-xl ${colorMap[metric.color]} shrink-0 ml-3 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-current/10`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Stats Bar */}
        <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <div className="absolute inset-0 w-2 h-2 bg-emerald-500 rounded-full animate-ping opacity-75" />
              </div>
              <span className="text-sm text-slate-400">System Online</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-px h-5 bg-white/5" />
              <LayoutDashboard className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-slate-400">{dashboard.recentActivity.length} Recent Events</span>
            </div>
            {riskCounts.HIGH > 0 && (
              <>
                <div className="w-px h-5 bg-white/5 hidden sm:block" />
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
                  <span className="text-sm text-rose-400 font-medium">{riskCounts.HIGH} High Risk Alerts</span>
                </div>
              </>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 transition-colors duration-300 hover:bg-white/10">
            <Globe className="w-3.5 h-3.5" />
            <span>Updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>

        {/* Admin Workspace */}
        {role === "admin" && (
          <div 
            onClick={() => navigate("/admin")}
            className="group relative bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-slate-900/20 border border-blue-500/20 hover:border-blue-500/40 rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/5 cursor-pointer overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative flex items-center gap-6">
              <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-500/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-500/20">
                <ShieldAlert className="w-7 h-7 text-blue-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white flex items-center gap-3">
                  System Administration Console
                  <span className="text-xs text-blue-400 font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-4px] group-hover:translate-x-0 flex items-center gap-1">
                    Access Console
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </h3>
                <p className="text-sm text-slate-400">
                  Manage users, audit authentication logs, and configure system security policies
                </p>
              </div>
              <div className="hidden lg:block text-blue-400/20 group-hover:text-blue-400/40 transition-colors duration-300">
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        )}

        {/* Activity Table */}
        <div className="bg-white/5 border border-white/5 rounded-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
          <div className="px-6 py-4 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/5 transition-colors duration-300">
            <div className="flex items-center gap-3 min-w-0">
              <History className="w-5 h-5 text-blue-400 shrink-0" />
              <h2 className="font-semibold text-white truncate">Recent Activity Log</h2>
              <span className="text-xs text-slate-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5 shrink-0">
                {dashboard.recentActivity.length} entries
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 shrink-0">
              <span className="flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 text-emerald-400 transition-all duration-300 hover:bg-emerald-500/20">
                <Zap className="w-3 h-3" />
                <span className="font-medium">Live</span>
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              </span>
              <button className="p-1.5 hover:bg-white/10 rounded-lg transition-all duration-200 hover:scale-110">
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5 bg-white/5">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Risk Level</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">Browser</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Platform</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Location</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.recentActivity.length === 0 ? (
                  <tr>
                    <td colSpan="6">
                      <div className="flex flex-col items-center justify-center py-12">
                        <div className="text-4xl mb-3 opacity-50">📭</div>
                        <p className="text-sm text-slate-400">No activity records found</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  dashboard.recentActivity.map((item, index) => (
                    <tr
                      key={item._id}
                      className="border-b border-white/5 last:border-none hover:bg-white/5 transition-colors duration-200 animate-in fade-in slide-in-from-bottom-4"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <td className="px-6 py-3">
                        <div className="flex flex-col">
                          <span className="text-xs font-mono text-slate-300 whitespace-nowrap">
                            {new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500">
                            {new Date(item.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                          item.risk === "LOW" 
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20" 
                            : item.risk === "MEDIUM" 
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20" 
                            : "bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20"
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            item.risk === "LOW" ? "bg-emerald-400" :
                            item.risk === "MEDIUM" ? "bg-amber-400" : "bg-rose-400"
                          }`} />
                          {item.risk}
                        </span>
                      </td>
                      <td className="px-6 py-3">
                        <span className={`text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                          item.status === "SUCCESS" || item.status === "COMPLETED" 
                            ? "text-emerald-400" 
                            : "text-slate-400"
                        }`}>
                          {item.status === "SUCCESS" || item.status === "COMPLETED" ? (
                            <CheckCircle className="w-3.5 h-3.5 inline mr-1" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 inline mr-1" />
                          )}
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-sm text-slate-400 hidden md:table-cell">
                        <div className="flex items-center gap-1.5">
                          <Monitor className="w-3.5 h-3.5 text-slate-500" />
                          <span className="truncate">{item.browser || '—'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3 text-sm text-slate-400 hidden lg:table-cell">
                        <div className="flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5 text-slate-500" />
                          {item.platform || '—'}
                        </div>
                      </td>
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          <span className="text-sm text-slate-300 truncate transition-colors duration-200 hover:text-white">
                            {locations[item._id] || (
                              <span className="text-slate-500 italic text-xs">
                                {resolvingLocations ? 'Resolving...' : 'Unknown'}
                              </span>
                            )}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-6 border-t border-white/5 animate-in fade-in duration-500 delay-500">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-4">
              <ShieldCheck className="w-4 h-4 text-slate-600" />
              <span>© 2026 SecureAuth. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                Online
              </span>
              <span className="w-px h-3 bg-white/5" />
              <span>v2.0.1</span>
              <span className="w-px h-3 bg-white/5" />
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                Encrypted
              </span>
              <span className="w-px h-3 bg-white/5" />
              <span className="text-blue-400 hover:text-blue-300 cursor-pointer transition-colors duration-200 hover:underline">Support</span>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;