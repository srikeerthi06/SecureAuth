import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
} from "chart.js";

import { Pie, Bar, Line } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement
);

function AdminCharts({ riskStats, browserStats, platformStats,  loginTrend, }) {
  const riskData = {
    labels: riskStats.map((r) => r._id),
    datasets: [
      {
        data: riskStats.map((r) => r.count),
      },
    ],
  };

  const browserData = {
    labels: browserStats.map((b) => b._id),
    datasets: [
      {
        label: "Logins",
        data: browserStats.map((b) => b.count),
      },
    ],
  };

  const platformData = {
    labels: platformStats.map((p) => p._id),
    datasets: [
      {
        label: "Users",
        data: platformStats.map((p) => p.count),
      },
    ],
  };

  const trendData = {
  labels: loginTrend.map(
    (item) =>
      `${item._id.day}/${item._id.month}`
  ),
  datasets: [
    {
      label: "Logins",
      data: loginTrend.map(
        (item) => item.count
      ),
      borderColor: "#06b6d4",
      backgroundColor: "#06b6d4",
      tension: 0.3,
    },
  ],
};

 return (
  <>
    <div className="grid md:grid-cols-3 gap-8 mt-8">
      <div className="bg-slate-800 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-white">
          Risk Distribution
        </h2>
        <Pie data={riskData} />
      </div>

      <div className="bg-slate-800 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-white">
          Browser Usage
        </h2>
        <Bar data={browserData} />
      </div>

      <div className="bg-slate-800 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4 text-white">
          Platform Usage
        </h2>
        <Bar data={platformData} />
      </div>
    </div>

    <div className="bg-slate-800 rounded-xl p-6 mt-8">
      <h2 className="text-xl font-bold mb-4 text-white">
        Login Trend
      </h2>

      <Line data={trendData} />
    </div>
  </>
);

     
}


export default AdminCharts;