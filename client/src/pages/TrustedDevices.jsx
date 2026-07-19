import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import { 
  Smartphone, 
  ShieldCheck, 
  ArrowLeft, 
  Trash2, 
  Monitor,
  Cpu,
  Globe,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  Database,
  Fingerprint,
  Laptop,
  Tablet
} from "lucide-react";

function TrustedDevices() {
  const [devices, setDevices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRemoving, setIsRemoving] = useState(false);

  const fetchDevices = async () => {
    setIsLoading(true);
    try {
      const { data } = await api.get("/security/trusted-devices");
      setDevices(data.devices || []);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const removeDevice = async () => {
    if (!window.confirm("Are you sure you want to remove all trusted devices?")) return;
    
    setIsRemoving(true);
    try {
      await api.delete("/security/trusted-devices");
      alert("Trusted device removed successfully");
      fetchDevices();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setIsRemoving(false);
    }
  };

  useEffect(() => { fetchDevices(); }, []);

  const getDeviceIcon = (platform) => {
    if (!platform) return <Smartphone className="w-5 h-5" />;
    const p = platform.toLowerCase();
    if (p.includes('windows') || p.includes('mac') || p.includes('linux')) {
      return <Laptop className="w-5 h-5" />;
    }
    if (p.includes('android') || p.includes('ios') || p.includes('iphone')) {
      return <Smartphone className="w-5 h-5" />;
    }
    if (p.includes('tablet') || p.includes('ipad')) {
      return <Tablet className="w-5 h-5" />;
    }
    return <Smartphone className="w-5 h-5" />;
  };

  const getDeviceColor = (platform) => {
    if (!platform) return "text-blue-400";
    const p = platform.toLowerCase();
    if (p.includes('windows')) return "text-cyan-400";
    if (p.includes('mac')) return "text-purple-400";
    if (p.includes('linux')) return "text-amber-400";
    if (p.includes('android')) return "text-emerald-400";
    if (p.includes('ios') || p.includes('iphone')) return "text-indigo-400";
    return "text-blue-400";
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'N/A';
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0b0f] text-white">
      
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10 relative">
        
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/security-center" 
            className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors duration-200 mb-4 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Security
          </Link>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Smartphone className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Trusted Devices</h1>
              <p className="text-slate-400 text-sm mt-0.5">Manage your trusted devices and sessions</p>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        {!isLoading && devices.length > 0 && (
          <div className="bg-[#111214] border border-white/5 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-sm text-slate-300">
                    <span className="font-bold text-white">{devices.length}</span> Trusted Device{devices.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Secure sessions</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                <span>Last updated: {new Date().toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        )}

        {/* Main Card */}
        <div className="bg-[#111214] border border-white/5 rounded-xl p-6">
          
          {isLoading ? (
            // Loading State
            <div className="flex flex-col items-center justify-center py-12">
              <div className="relative">
                <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
              </div>
              <p className="text-slate-400 text-sm mt-4">Loading trusted devices...</p>
            </div>
          ) : devices.length === 0 ? (
            // Empty State
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
                <Smartphone className="w-10 h-10 text-slate-600" />
              </div>
              <h3 className="text-lg font-medium text-white mb-1">No Trusted Devices</h3>
              <p className="text-slate-400 text-sm max-w-sm">
                Your trusted devices will appear here once you log in from a device and mark it as trusted.
              </p>
            </div>
          ) : (
            // Device List
            <div>
              <div className="space-y-3">
                {devices.map((d, i) => {
                  const DeviceIcon = getDeviceIcon(d.platform);
                  const deviceColor = getDeviceColor(d.platform);
                  
                  return (
                    <div 
                      key={i} 
                      className="bg-[#1a1b1f] border border-white/5 rounded-xl p-4 hover:border-white/10 transition-all duration-200"
                    >
                      <div className="flex items-start gap-4">
                        {/* Device Icon */}
                        <div className={`w-12 h-12 rounded-xl ${deviceColor.replace('text', 'bg')}/10 border border-white/5 flex items-center justify-center shrink-0`}>
                          {DeviceIcon}
                        </div>

                        {/* Device Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="text-sm font-medium text-white">
                              {d.platform || 'Unknown Device'}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-medium rounded-full border border-emerald-500/20">
                              <CheckCircle className="w-3 h-3" />
                              Trusted
                            </span>
                          </div>
                          
                          <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                            <div className="flex items-center gap-1.5 text-slate-400">
                              <Monitor className="w-3.5 h-3.5 text-slate-500" />
                              <span className="truncate">{d.browser || 'Unknown Browser'}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-400">
                              <Cpu className="w-3.5 h-3.5 text-slate-500" />
                              <span>{d.platform || 'Unknown'}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-400">
                              <Globe className="w-3.5 h-3.5 text-slate-500" />
                              <span>{d.ip || 'IP Unknown'}</span>
                            </div>
                          </div>
                          
                          {/* Fingerprint (hidden on small screens) */}
                          {d.fingerprint && (
                            <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-500">
                              <Fingerprint className="w-3 h-3" />
                              <span className="font-mono truncate">{d.fingerprint}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Remove Button */}
              <div className="mt-6 pt-4 border-t border-white/5">
                <button
                  onClick={removeDevice}
                  disabled={isRemoving}
                  className={`w-full flex items-center justify-center gap-2 py-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg text-sm font-medium transition-all duration-200 border border-rose-500/20 hover:border-rose-500/30 ${
                    isRemoving ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {isRemoving ? (
                    <>
                      <div className="w-4 h-4 border-2 border-rose-400/20 border-t-rose-400 rounded-full animate-spin" />
                      <span>Removing...</span>
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4" />
                      <span>Remove All Trusted Devices</span>
                    </>
                  )}
                </button>
                <p className="text-xs text-slate-500 text-center mt-2">
                  This will log you out from all trusted devices
                </p>
              </div>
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
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Protected</span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-white/5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>© 2026 SecureAuth. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-3">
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

export default TrustedDevices;