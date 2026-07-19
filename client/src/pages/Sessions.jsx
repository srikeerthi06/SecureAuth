import { useEffect, useState } from "react";
import {
  getSessions,
  logoutSession,
  logoutAllSessions,
} from "../services/sessionService";
import {
  Monitor,
  Globe,
  Laptop,
  MapPin,
  Clock,
  CheckCircle2,
  LogOut,
  ShieldCheck,
} from "lucide-react";

export default function Sessions() {
  const [sessions, setSessions] = useState([]);

  const loadSessions = async () => {
    const res = await getSessions();
    setSessions(res.data);
  };

  useEffect(() => {
    loadSessions();
  }, []);

  const removeSession = async (id) => {
    await logoutSession(id);
    loadSessions();
  };

  const removeOthers = async () => {
    await logoutAllSessions();
    loadSessions();
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-300 font-sans antialiased">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">

        <div className="flex items-center gap-3 mb-2">
          <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
            <ShieldCheck size={20} className="text-blue-400" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Active Sessions
          </h1>
        </div>
        <p className="text-sm text-slate-500 mb-6 ml-[52px]">
          Devices currently signed in to your account.
        </p>

        <button
          onClick={removeOthers}
          className="flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-sm font-semibold px-5 py-2.5 rounded-full transition-colors mb-8"
        >
          <LogOut size={15} />
          Logout All Other Devices
        </button>

        <div className="space-y-4">
          {sessions.length === 0 ? (
            <div className="bg-[#111622] border border-slate-800/60 rounded-xl p-10 text-center text-slate-500 text-sm">
              No active sessions found.
            </div>
          ) : (
            sessions.map((session) => (
              <div
                key={session._id}
                className={`bg-[#111622] border rounded-2xl p-5 sm:p-6 shadow-xl transition-colors ${
                  session.isCurrent
                    ? "border-emerald-500/30"
                    : "border-slate-800/60 hover:border-slate-700"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-3">
                      <Laptop size={18} className="text-blue-400 shrink-0" />
                      <h2 className="font-bold text-white text-lg">
                        {session.device || "Unknown Device"}
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Globe size={14} className="text-slate-500 shrink-0" />
                        <span>{session.browser || "Unknown Browser"}</span>
                      </div>

                      <div className="flex items-center gap-2 text-slate-400">
                        <Monitor size={14} className="text-slate-500 shrink-0" />
                        <span>{session.platform || "Unknown Platform"}</span>
                      </div>

                      <div className="flex items-center gap-2 text-slate-400">
                        <MapPin size={14} className="text-slate-500 shrink-0" />
                        <span>
                          {session.location && session.location !== "Unknown"
                            ? session.location
                            : "Location unavailable"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-slate-400">
                        <Clock size={14} className="text-slate-500 shrink-0" />
                        <span>
                          {new Date(session.loginAt).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 flex sm:flex-col items-start sm:items-end gap-3">
                    {session.isCurrent ? (
                      <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full">
                        <CheckCircle2 size={13} />
                        Current Device
                      </span>
                    ) : (
                      <button
                        onClick={() => removeSession(session._id)}
                        className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-semibold px-4 py-2 rounded-full transition-colors whitespace-nowrap"
                      >
                        Logout
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}