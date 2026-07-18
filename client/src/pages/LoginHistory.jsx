import { useEffect, useState } from "react";
import api from "../services/api";
import { getDashboard } from "../services/dashboardService";

function LoginHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const dashboardRes = await getDashboard();
        const email = dashboardRes.data.dashboard.user.email;

        const res = await api.get(`/history/${encodeURIComponent(email)}`);
        setHistory(res.data.history || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load login history.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold">Login History</h1>
            <p className="mt-2 text-slate-400">Review your recent authentication attempts and risk outcomes.</p>
          </div>
        </div>

        {loading ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 text-slate-300">Loading history…</div>
        ) : error ? (
          <div className="rounded-3xl border border-rose-600 bg-rose-950/30 p-6 text-rose-300">{error}</div>
        ) : history.length === 0 ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 text-slate-400">No login history found.</div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-lg shadow-slate-950/20">
            <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
              <thead className="bg-slate-900 text-slate-400">
                <tr>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Risk</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Browser</th>
                  <th className="px-6 py-4">Platform</th>
                  <th className="px-6 py-4">Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {history.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-800">
                    <td className="px-6 py-4 text-slate-300">{new Date(item.createdAt).toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        item.risk === "LOW"
                          ? "bg-emerald-600 text-emerald-100"
                          : item.risk === "MEDIUM"
                          ? "bg-amber-600 text-amber-100"
                          : "bg-rose-600 text-rose-100"
                      }`}>
                        {item.risk}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{item.status}</td>
                    <td className="px-6 py-4 text-slate-300">{item.browser}</td>
                    <td className="px-6 py-4 text-slate-300">{item.platform}</td>
                    <td className="px-6 py-4 text-slate-300">
                      {item.location?.latitude ? `${item.location.latitude.toFixed(3)}, ${item.location.longitude.toFixed(3)}` : "Unknown"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default LoginHistory;