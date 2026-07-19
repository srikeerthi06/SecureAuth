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

function AdminCharts({ riskStats, browserStats, platformStats, loginTrend }) {
  // Chart options with dark theme
  const chartOptions = {
    plugins: {
      legend: {
        labels: {
          color: '#94a3b8',
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        backgroundColor: '#1a1b1f',
        titleColor: '#ffffff',
        bodyColor: '#94a3b8',
        borderColor: '#2d3748',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8
      }
    },
    responsive: true,
    maintainAspectRatio: true
  };

  const barOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: '#64748b',
          font: {
            size: 11
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false
        }
      },
      x: {
        ticks: {
          color: '#64748b',
          font: {
            size: 11
          }
        },
        grid: {
          display: false
        }
      }
    }
  };

  const lineOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: '#64748b',
          font: {
            size: 11
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false
        }
      },
      x: {
        ticks: {
          color: '#64748b',
          font: {
            size: 11
          }
        },
        grid: {
          display: false
        }
      }
    }
  };

  // Risk Data with colors
  const riskColors = {
    LOW: '#10b981',
    MEDIUM: '#f59e0b',
    HIGH: '#ef4444'
  };

  const riskData = {
    labels: riskStats.map((r) => r._id),
    datasets: [
      {
        data: riskStats.map((r) => r.count),
        backgroundColor: riskStats.map((r) => riskColors[r._id] || '#6366f1'),
        borderColor: riskStats.map((r) => riskColors[r._id] || '#6366f1'),
        borderWidth: 2,
        hoverOffset: 8
      },
    ],
  };

  const browserData = {
    labels: browserStats.map((b) => b._id),
    datasets: [
      {
        label: "Logins",
        data: browserStats.map((b) => b.count),
        backgroundColor: browserStats.map((_, i) => {
          const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#ef4444'];
          return colors[i % colors.length] + '80';
        }),
        borderColor: browserStats.map((_, i) => {
          const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#ef4444'];
          return colors[i % colors.length];
        }),
        borderWidth: 2,
        borderRadius: 6,
        maxBarThickness: 40
      },
    ],
  };

  const platformData = {
    labels: platformStats.map((p) => p._id),
    datasets: [
      {
        label: "Users",
        data: platformStats.map((p) => p.count),
        backgroundColor: platformStats.map((_, i) => {
          const colors = ['#8b5cf6', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];
          return colors[i % colors.length] + '80';
        }),
        borderColor: platformStats.map((_, i) => {
          const colors = ['#8b5cf6', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];
          return colors[i % colors.length];
        }),
        borderWidth: 2,
        borderRadius: 6,
        maxBarThickness: 40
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
        backgroundColor: "rgba(6, 182, 212, 0.1)",
        tension: 0.4,
        fill: true,
        pointBackgroundColor: "#06b6d4",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Three Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Risk Distribution */}
        <div className="bg-[#111214] border border-white/5 rounded-xl p-6 transition-all duration-300 hover:border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-rose-500/10 rounded-lg border border-rose-500/20 flex items-center justify-center">
              <span className="text-rose-400 text-sm font-bold">!</span>
            </div>
            <h3 className="text-sm font-semibold text-white">Risk Distribution</h3>
          </div>
          <div className="h-[220px] flex items-center justify-center">
            <Pie data={riskData} options={chartOptions} />
          </div>
        </div>

        {/* Browser Usage */}
        <div className="bg-[#111214] border border-white/5 rounded-xl p-6 transition-all duration-300 hover:border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-blue-500/10 rounded-lg border border-blue-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">Browser Usage</h3>
          </div>
          <div className="h-[220px]">
            <Bar data={browserData} options={barOptions} />
          </div>
        </div>

        {/* Platform Usage */}
        <div className="bg-[#111214] border border-white/5 rounded-xl p-6 transition-all duration-300 hover:border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-violet-500/10 rounded-lg border border-violet-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">Platform Usage</h3>
          </div>
          <div className="h-[220px]">
            <Bar data={platformData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Login Trend - Full Width */}
      <div className="bg-[#111214] border border-white/5 rounded-xl p-6 transition-all duration-300 hover:border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-cyan-500/10 rounded-lg border border-cyan-500/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Login Trend</h3>
            <p className="text-xs text-slate-400">Daily authentication activity over time</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              Live
            </span>
          </div>
        </div>
        <div className="h-[280px]">
          <Line data={trendData} options={lineOptions} />
        </div>
      </div>
    </div>
  );
}

export default AdminCharts;