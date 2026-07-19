import { useEffect, useMemo, useState } from "react";
import {
  getAdminDashboard,
  getAllUsers,
  blockUser,
  unblockUser,
  changeUserRole,
  deleteUser,
} from "../services/adminService";
import AdminCharts from "../components/AdminCharts";
import { 
  Users, 
  LogIn, 
  Fingerprint, 
  Smartphone, 
  AlertTriangle, 
  ShieldOff,
  Search,
  Filter,
  UserPlus,
  Shield,
  UserX,
  Trash2,
  Lock,
  Unlock,
  ChevronDown,
  Activity,
  BarChart3,
  Settings,
  Bell,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Circle,
  CheckCircle,
  XCircle,
  LayoutDashboard,
  Crown,
  User as UserIcon,
  LogOut,
  PieChart,
  Clock,
  Globe,
  Monitor,
  HelpCircle,
  Download,
  MoreVertical,
  Gauge,
  Zap,
  Sparkles,
  ArrowUp,
  ArrowDown
} from "lucide-react";

function AdminDashboard() {
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("ALL");
  const [users, setUsers] = useState([]);
  const [userSearch, setUserSearch] = useState("");
  const [userActionLoading, setUserActionLoading] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await getAdminDashboard();
        setData(res.data);
        setIsLoading(false);
      } catch (err) {
        console.error(err);
        setIsLoading(false);
      }
    };

    loadDashboard();
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await getAllUsers();
      setUsers(res.data.users);
    } catch (err) {
      console.error(err);
    }
  };

  const handleBlock = async (id) => {
    setUserActionLoading(id);
    try {
      await blockUser(id);
      await loadUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to block user");
    } finally {
      setUserActionLoading(null);
    }
  };

  const handleUnblock = async (id) => {
    setUserActionLoading(id);
    try {
      await unblockUser(id);
      await loadUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to unblock user");
    } finally {
      setUserActionLoading(null);
    }
  };

  const handleRoleChange = async (id, currentRole) => {
    const newRole = currentRole === "admin" ? "user" : "admin";
    const confirmed = window.confirm(
      `Change this user's role to "${newRole}"?`
    );
    if (!confirmed) return;

    setUserActionLoading(id);
    try {
      await changeUserRole(id, newRole);
      await loadUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update role");
    } finally {
      setUserActionLoading(null);
    }
  };

  const handleDelete = async (id, email) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${email}?`
    );
    if (!confirmed) return;

    setUserActionLoading(id);
    try {
      await deleteUser(id);
      await loadUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete user");
    } finally {
      setUserActionLoading(null);
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
        u.email.toLowerCase().includes(userSearch.toLowerCase())
    );
  }, [users, userSearch]);

  const recentLogins = data?.recentLogins || [];

  const filteredLogins = useMemo(() => {
    return recentLogins.filter((login) => {
      const matchesSearch =
        (login.userId?.name || "")
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (login.userId?.email || login.email || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesRisk =
        riskFilter === "ALL" || login.risk === riskFilter;

      return matchesSearch && matchesRisk;
    });
  }, [recentLogins, search, riskFilter]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveTab(sectionId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0b0f] flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <div className="w-16 h-16 border-3 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Shield className="w-7 h-7 text-blue-500 animate-pulse" />
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-white font-medium text-lg">Loading Dashboard</h3>
            <p className="text-slate-400 text-sm">Preparing your admin console...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { stats } = data;

  const statCards = [
    { title: "Total Users", value: stats.totalUsers, icon: Users, color: "blue", change: "+12%", trend: "up", description: "Active accounts" },
    { title: "Total Logins", value: stats.totalLogins, icon: LogIn, color: "violet", change: "+8.5%", trend: "up", description: "Lifetime sessions" },
    { title: "Passkey Users", value: stats.passkeyUsers, icon: Fingerprint, color: "emerald", change: "+23%", trend: "up", description: "Biometric enabled" },
    { title: "Trusted Devices", value: stats.trustedDevices, icon: Smartphone, color: "cyan", change: "+5.2%", trend: "up", description: "Registered endpoints" },
    { title: "High Risk", value: stats.highRisk, icon: AlertTriangle, color: "rose", change: "-3.1%", trend: "down", description: "Suspicious activity" },
    { title: "Blocked", value: stats.blocked, icon: ShieldOff, color: "orange", change: "-1.8%", trend: "down", description: "Prevented attempts" },
  ];

  const tabs = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "activity", label: "Activity", icon: Activity },
    { id: "analytics", label: "Analytics", icon: PieChart },
    { id: "users", label: "Users", icon: Users, badge: users.length },
  ];

  return (
    <div className="min-h-screen bg-[#0a0b0f] text-white">
      
      {/* ===== TOP NAVIGATION ===== */}
      <header className="sticky top-0 z-50 bg-[#111214]/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25 transition-transform hover:scale-105">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-white">Secure<span className="text-blue-400">Auth</span></span>
                <span className="ml-2 text-[10px] text-slate-400 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">Admin</span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => scrollToSection(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                    {tab.badge && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        isActive ? "bg-blue-500/20 text-blue-400" : "bg-white/5 text-slate-400"
                      }`}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors border border-transparent hover:border-white/5">
                <HelpCircle className="w-5 h-5 text-slate-400" />
              </button>
              <button className="relative p-2 hover:bg-white/5 rounded-lg transition-colors border border-transparent hover:border-white/5">
                <Bell className="w-5 h-5 text-slate-400" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-[#111214] animate-pulse" />
              </button>
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors border border-transparent hover:border-white/5">
                <Settings className="w-5 h-5 text-slate-400" />
              </button>
              <div className="w-px h-6 bg-white/5 mx-2" />
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-transform hover:scale-105">
                  A
                </div>
                <button className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                  <span>Admin</span>
                  <LogOut className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8 space-y-10">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-blue-400" />
              Dashboard
            </h1>
            <p className="text-sm text-slate-400 mt-1">Overview of your system metrics and activity</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/5 rounded-lg text-sm font-medium text-slate-300 hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5">
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-sm font-medium text-white transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>
        </div>

        {/* Stats Grid with Proper Gaps */}
        <section id="overview" className="scroll-mt-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 gap-5">
            {statCards.map((stat, idx) => {
              const Icon = stat.icon;
              const colors = {
                blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
                violet: "bg-violet-500/10 text-violet-400 border-violet-500/20",
                emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
                rose: "bg-rose-500/10 text-rose-400 border-rose-500/20",
                orange: "bg-orange-500/10 text-orange-400 border-orange-500/20",
              };
              const trendColors = stat.trend === "up" ? "text-emerald-400" : "text-rose-400";
              const TrendIcon = stat.trend === "up" ? ArrowUp : ArrowDown;
              
              return (
                <div 
                  key={idx}
                  className="group bg-[#111214] border border-white/5 rounded-xl p-5 transition-all duration-300 hover:bg-white/5 hover:border-blue-500/20 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/5 animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider truncate">
                        {stat.title}
                      </p>
                      <p className="mt-2 text-2xl font-bold text-white tracking-tight">
                        {stat.value}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className={`text-xs font-medium flex items-center gap-0.5 ${trendColors}`}>
                          <TrendIcon className="w-3 h-3" />
                          {stat.change}
                        </div>
                        <span className="text-[10px] text-slate-500">•</span>
                        <span className="text-[10px] text-slate-500">{stat.description}</span>
                      </div>
                    </div>
                    <div className={`p-2.5 rounded-xl ${colors[stat.color]} shrink-0 ml-3 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Activity Log */}
        <section id="activity" className="scroll-mt-20">
          <div className="bg-[#111214] border border-white/5 rounded-xl overflow-hidden transition-all duration-300 hover:border-white/10">
            <div className="px-6 py-4 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
                  <Activity className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h2 className="font-semibold text-white">Recent Activity</h2>
                  <p className="text-xs text-slate-400">Monitor user authentication events</p>
                </div>
                <span className="text-xs text-slate-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5 shrink-0">
                  {filteredLogins.length} entries
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400 shrink-0">
                <span className="flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 text-emerald-400">
                  <Zap className="w-3 h-3" />
                  <span className="font-medium">Live</span>
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                </span>
              </div>
            </div>

            {/* Search & Filter */}
            <div className="px-6 py-3 border-b border-white/5 flex flex-col sm:flex-row gap-3 bg-white/5">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-[#1a1b1f] text-white pl-9 pr-4 py-2 rounded-lg border border-white/5 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 focus:outline-none transition-all duration-200 text-sm placeholder:text-slate-500"
                />
              </div>
              <div className="relative sm:w-44">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <select
                  value={riskFilter}
                  onChange={(e) => setRiskFilter(e.target.value)}
                  className="w-full bg-[#1a1b1f] text-white pl-9 pr-8 py-2 rounded-lg border border-white/5 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 focus:outline-none transition-all duration-200 text-sm appearance-none cursor-pointer"
                >
                  <option value="ALL">All Risks</option>
                  <option value="LOW">🟢 Low</option>
                  <option value="MEDIUM">🟡 Medium</option>
                  <option value="HIGH">🔴 High</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">User</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Risk</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">Browser</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Platform</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLogins.length === 0 ? (
                    <tr>
                      <td colSpan="6">
                        <div className="flex flex-col items-center justify-center py-16">
                          <div className="text-4xl mb-3 opacity-50">📭</div>
                          <p className="text-sm text-slate-400">No activity found</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredLogins.map((login, index) => (
                      <tr
                        key={login._id}
                        className="border-b border-white/5 last:border-none hover:bg-white/5 transition-colors duration-200"
                      >
                        <td className="px-6 py-3">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white truncate">{login.userId?.name || "Unknown"}</p>
                            <p className="text-xs text-slate-400 truncate">{login.userId?.email || login.email}</p>
                          </div>
                        </td>
                        <td className="px-6 py-3">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${
                            login.risk === "LOW" 
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                              : login.risk === "MEDIUM" 
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" 
                              : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                          }`}>
                            <Circle className={`w-1.5 h-1.5 fill-current ${
                              login.risk === "LOW" ? "text-emerald-400" :
                              login.risk === "MEDIUM" ? "text-amber-400" : "text-rose-400"
                            }`} />
                            {login.risk}
                          </span>
                        </td>
                        <td className="px-6 py-3">
                          <span className={`text-sm font-medium whitespace-nowrap ${
                            login.status === "SUCCESS" || login.status === "COMPLETED" 
                              ? "text-emerald-400" 
                              : "text-slate-400"
                          }`}>
                            {login.status === "SUCCESS" || login.status === "COMPLETED" ? (
                              <CheckCircle className="w-3.5 h-3.5 inline mr-1" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5 inline mr-1" />
                            )}
                            {login.status}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-sm text-slate-400 hidden md:table-cell">
                          <div className="flex items-center gap-1.5">
                            <Monitor className="w-3.5 h-3.5 text-slate-500" />
                            <span className="truncate">{login.browser || '—'}</span>
                          </div>
                        </td>
                        <td className="px-6 py-3 text-sm text-slate-400 hidden lg:table-cell">
                          {login.platform || '—'}
                        </td>
                        <td className="px-6 py-3">
                          <div className="text-xs text-slate-400 whitespace-nowrap">
                            {new Date(login.createdAt).toLocaleDateString()}
                            <span className="block text-[10px] text-slate-500">
                              <Clock className="w-3 h-3 inline mr-0.5" />
                              {new Date(login.createdAt).toLocaleTimeString()}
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
        </section>

        {/* Analytics & Quick Stats */}
        <section id="analytics" className="scroll-mt-20">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Analytics */}
            <div className="xl:col-span-2 bg-[#111214] border border-white/5 rounded-xl p-6 transition-all duration-300 hover:border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-violet-500/10 rounded-lg border border-violet-500/20">
                  <BarChart3 className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <h2 className="font-semibold text-white">Analytics</h2>
                  <p className="text-xs text-slate-400">Real-time insights and metrics</p>
                </div>
                <span className="text-xs text-slate-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5">Live</span>
              </div>
              <AdminCharts
                riskStats={data.riskStats}
                browserStats={data.browserStats}
                platformStats={data.platformStats}
                loginTrend={data.loginTrend}
              />
            </div>

            {/* Quick Stats */}
            <div className="bg-[#111214] border border-white/5 rounded-xl p-6 transition-all duration-300 hover:border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                  <Gauge className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h2 className="font-semibold text-white">Quick Stats</h2>
                  <p className="text-xs text-slate-400">Key metrics at a glance</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Active Users", value: stats.totalUsers, color: "blue" },
                  { label: "Passkey Enabled", value: stats.passkeyUsers, color: "emerald" },
                  { label: "Trusted Devices", value: stats.trustedDevices, color: "violet" },
                  { label: "High Risk", value: stats.highRisk, color: "rose" },
                  { label: "Blocked", value: stats.blocked, color: "orange" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`w-2 h-2 rounded-full bg-${item.color}-500 shrink-0`} />
                      <span className="text-sm text-slate-300 truncate">{item.label}</span>
                    </div>
                    <span className={`text-sm font-bold text-white ml-4 shrink-0 ${
                      item.label === "High Risk" ? "text-rose-400" : 
                      item.label === "Blocked" ? "text-orange-400" : ""
                    }`}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* User Management */}
        <section id="users" className="scroll-mt-20">
          <div className="bg-[#111214] border border-white/5 rounded-xl overflow-hidden transition-all duration-300 hover:border-white/10">
            <div className="px-6 py-4 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                  <Users className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h2 className="font-semibold text-white">User Management</h2>
                  <p className="text-xs text-slate-400">Manage system users and permissions</p>
                </div>
                <span className="text-xs text-slate-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5 shrink-0">
                  {filteredUsers.length} users
                </span>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-sm font-medium text-white transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 shrink-0">
                <UserPlus className="w-4 h-4" />
                Add User
              </button>
            </div>

            {/* Search */}
            <div className="px-6 py-3 border-b border-white/5 bg-white/5">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search users by name or email..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="w-full bg-[#1a1b1f] text-white pl-9 pr-4 py-2 rounded-lg border border-white/5 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 focus:outline-none transition-all duration-200 text-sm placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* User Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">User</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan="4">
                        <div className="flex flex-col items-center justify-center py-16">
                          <div className="text-4xl mb-3 opacity-50">👤</div>
                          <p className="text-sm text-slate-400">No users found</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((u) => (
                      <tr
                        key={u._id}
                        className="border-b border-white/5 last:border-none hover:bg-white/5 transition-colors duration-200"
                      >
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-full flex items-center justify-center text-sm font-bold text-blue-400 border border-blue-500/20 shrink-0">
                              {u.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-white truncate">{u.name}</p>
                              <p className="text-xs text-slate-400 truncate">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-3">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${
                            u.role === "admin" 
                              ? "bg-violet-500/10 text-violet-400 border border-violet-500/20"
                              : "bg-white/5 text-slate-400 border border-white/5"
                          }`}>
                            {u.role === "admin" && <Crown className="w-3 h-3" />}
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-3">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${
                            u.isBlocked 
                              ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                              : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          }`}>
                            {u.isBlocked ? <XCircle className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                            {u.isBlocked ? "Blocked" : "Active"}
                          </span>
                        </td>
                        <td className="px-6 py-3">
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              onClick={() => handleRoleChange(u._id, u.role)}
                              disabled={userActionLoading === u._id}
                              className="px-3 py-1 bg-violet-500/10 hover:bg-violet-500/20 text-violet-400 text-xs font-medium rounded-lg transition-all duration-200 border border-violet-500/20 disabled:opacity-50 whitespace-nowrap hover:-translate-y-0.5"
                            >
                              {u.role === "admin" ? "Remove Admin" : "Make Admin"}
                            </button>

                            {u.isBlocked ? (
                              <button
                                onClick={() => handleUnblock(u._id)}
                                disabled={userActionLoading === u._id}
                                className="px-3 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-medium rounded-lg transition-all duration-200 border border-emerald-500/20 disabled:opacity-50 whitespace-nowrap hover:-translate-y-0.5"
                              >
                                <Unlock className="w-3 h-3 inline mr-1" />
                                Unblock
                              </button>
                            ) : (
                              <button
                                onClick={() => handleBlock(u._id)}
                                disabled={userActionLoading === u._id}
                                className="px-3 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-xs font-medium rounded-lg transition-all duration-200 border border-amber-500/20 disabled:opacity-50 whitespace-nowrap hover:-translate-y-0.5"
                              >
                                <Lock className="w-3 h-3 inline mr-1" />
                                Block
                              </button>
                            )}

                            <button
                              onClick={() => handleDelete(u._id, u.email)}
                              disabled={userActionLoading === u._id}
                              className="px-3 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-medium rounded-lg transition-all duration-200 border border-rose-500/20 disabled:opacity-50 whitespace-nowrap hover:-translate-y-0.5"
                            >
                              <Trash2 className="w-3 h-3 inline mr-1" />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-white/5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-4">
              <Shield className="w-4 h-4" />
              <span>© 2026 SecureAuth. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-4 flex-wrap justify-center">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                Online
              </span>
              <span>v3.0.1</span>
              <span>•</span>
              <span>Secure Connection</span>
              <span>•</span>
              <span className="text-blue-400 hover:text-blue-300 cursor-pointer transition-colors">Support</span>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}

export default AdminDashboard;