import { useEffect, useMemo, useState } from "react";
import { getAdminDashboard } from "../services/adminService";
import AdminCharts from "../components/AdminCharts";

function AdminDashboard() {
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("ALL");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await getAdminDashboard();
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    loadDashboard();
  }, []);

  // Safe default while loading
  const recentLogins = data?.recentLogins || [];

  // Always call useMemo (avoids hook order errors)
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

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading Admin Dashboard...
      </div>
    );
  }

  const { stats } = data;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <Card title="Total Users" value={stats.totalUsers} />
        <Card title="Total Logins" value={stats.totalLogins} />
        <Card title="Passkey Users" value={stats.passkeyUsers} />
        <Card title="Trusted Devices" value={stats.trustedDevices} />
        <Card title="High Risk Logins" value={stats.highRisk} />
        <Card title="Blocked Logins" value={stats.blocked} />
      </div>

      {/* Recent Login Activity */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          Recent Login Activity
        </h2>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-slate-800 text-white px-4 py-2 rounded-lg border border-slate-600 w-full md:w-80 focus:outline-none"
          />

          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="bg-slate-800 text-white px-4 py-2 rounded-lg border border-slate-600"
          >
            <option value="ALL">All Risks</option>
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>
        </div>

        <div className="overflow-x-auto bg-slate-800 rounded-xl">
          <table className="w-full text-left">
            <thead className="bg-slate-700">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Risk</th>
                <th className="p-4">Status</th>
                <th className="p-4">Browser</th>
                <th className="p-4">Platform</th>
                <th className="p-4">Time</th>
              </tr>
            </thead>

            <tbody>
              {filteredLogins.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center p-6 text-gray-400"
                  >
                    No matching records found.
                  </td>
                </tr>
              ) : (
                filteredLogins.map((login) => (
                  <tr
                    key={login._id}
                    className="border-b border-slate-700 hover:bg-slate-700"
                  >
                    <td className="p-4">
                      <div className="font-semibold">
                        {login.userId?.name || "Unknown"}
                      </div>
                      <div className="text-sm text-gray-400">
                        {login.userId?.email || login.email}
                      </div>
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-white ${
                          login.risk === "LOW"
                            ? "bg-green-600"
                            : login.risk === "MEDIUM"
                            ? "bg-yellow-500"
                            : "bg-red-600"
                        }`}
                      >
                        {login.risk}
                      </span>
                    </td>

                    <td className="p-4">{login.status}</td>

                    <td className="p-4">{login.browser}</td>

                    <td className="p-4">{login.platform}</td>

                    <td className="p-4">
                      {new Date(login.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Analytics */}
      <div className="mt-10">
        <AdminCharts
          riskStats={data.riskStats}
          browserStats={data.browserStats}
          platformStats={data.platformStats}
          loginTrend={data.loginTrend}
        />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-slate-800 rounded-xl p-6 shadow-lg">
      <h3 className="text-gray-400 text-sm">{title}</h3>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  );
}

export default AdminDashboard;