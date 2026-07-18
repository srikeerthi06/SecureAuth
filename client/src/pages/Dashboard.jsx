import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDashboard } from "../services/dashboardService";
import { getLocationName } from "../utils/getLocationName";
import { Link } from "react-router-dom";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [locations, setLocations] = useState({});
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await getDashboard();
        setDashboard(res.data.dashboard);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Unable to load dashboard.");
      }
    };

    fetchDashboard();
  }, []);
  useEffect(() => {
  if (!dashboard) return;

  const loadLocations = async () => {
    const locationMap = {};

    for (const item of dashboard.recentActivity) {
      if (item.location?.latitude && item.location?.longitude) {
        const place = await getLocationName(
          item.location.latitude,
          item.location.longitude
        );

        locationMap[item._id] = `${place.city}, ${place.country}`;
      }
    }

    setLocations(locationMap);
  };

  loadLocations();
}, [dashboard]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex justify-center items-center">
        <h2>{error}</h2>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex justify-center items-center">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold mb-2">
        Welcome, {dashboard.user.name} 👋
      </h1>

      <p className="text-gray-400 mb-8">
        SecureAuth Security Dashboard
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 rounded-xl p-6">
          <h3 className="text-gray-400">Trusted Devices</h3>
          <p className="text-3xl font-bold">
            {dashboard.security.trustedDevices}
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6">
          <h3 className="text-gray-400">Total Logins</h3>
          <p className="text-3xl font-bold">
            {dashboard.security.totalLogins}
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6">
          <h3 className="text-gray-400">Passkey</h3>
          <p className="text-2xl font-bold">
            {dashboard.security.passkeyEnabled ? "✅ Enabled" : "❌ Disabled"}
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6">
          <h3 className="text-gray-400">OTP</h3>
          <p className="text-2xl font-bold">
            {dashboard.security.otpEnabled ? "✅ Enabled" : "❌ Disabled"}
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6">
          <h3 className="text-gray-400">Last Login</h3>
          <p className="text-lg">
            {dashboard.security.lastLogin
              ? new Date(dashboard.security.lastLogin).toLocaleString()
              : "No logins yet"}
          </p>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="mt-10 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl"
      >
        Logout
      </button>
      <Link
  to="/security"
  className="btn btn-dark"
>
  🔐 Security Center
</Link> 
      {/* Recent Activity */}
<div className="mt-10">
  <h2 className="text-2xl font-bold mb-4">
    Recent Activity
  </h2>

  <div className="overflow-x-auto bg-slate-800 rounded-xl">
    <table className="w-full text-left">
      <thead className="bg-slate-700">
        <tr>
          <th className="p-4">Time</th>
          <th className="p-4">Risk</th>
          <th className="p-4">Status</th>
          <th className="p-4">Browser</th>
          <th className="p-4">Platform</th>
          <th className="p-4">Location</th>
          
        </tr>
      </thead>

      <tbody>
        {dashboard.recentActivity.length === 0 ? (
          <tr>
            <td colSpan={6} className="p-6 text-center text-gray-400">
              No Login Activity
            </td>
          </tr>
        ) : (
          dashboard.recentActivity.map((item) => (
            <tr
              key={item._id}
              className="border-b border-slate-700 hover:bg-slate-700"
            >
              <td className="p-4">
                {new Date(item.createdAt).toLocaleString()}
              </td>

              <td className="p-4">
                <span
                  className={`px-3 py-1 rounded-full text-white text-sm ${
                    item.risk === "LOW"
                      ? "bg-green-600"
                      : item.risk === "MEDIUM"
                      ? "bg-yellow-500"
                      : "bg-red-600"
                  }`}
                >
                  {item.risk}
                </span>
              </td>

              <td className="p-4">{item.status}</td>

              <td className="p-4">{item.browser}</td>

              <td className="p-4">{item.platform}</td>
              <td className="p-4">
  {locations[item._id] || "Loading..."}
</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
</div>
    </div>
  );
}

export default Dashboard;