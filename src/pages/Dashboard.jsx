import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  Avatar,
  SparklineKpiCard,
  StatusPill,
  SubjectThumb,
  SwirlBanner,
} from "../components/ui/AdminPrimitives";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: "#14171F",
      titleFont: { family: "Nunito", weight: "800", size: 13 },
      bodyFont: { family: "Nunito", weight: "700", size: 12 },
      padding: 10,
      cornerRadius: 12,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      border: { display: false },
      grid: { color: "#EEF2F7" },
      ticks: {
        stepSize: 2,
        color: "#7B8398",
        font: { family: "Nunito", weight: "700", size: 12 },
      },
    },
    x: {
      border: { display: false },
      grid: { display: false },
      ticks: {
        color: "#454C5E",
        font: { family: "Nunito", weight: "800", size: 12 },
      },
    },
  },
};

function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [logs, setLogs] = useState([]);
  const [recentRequests, setRecentRequests] = useState([]);
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadDashboardData() {
      setLoading(true);
      setError(null);
      try {
        const [statsRes, logsRes, requestsRes, chartRes] = await Promise.all([
          api.get("/admin/stats"),
          api.get("/admin/activity-logs"),
          api.get("/admin/recent-requests"),
          api.get("/admin/chart-data"),
        ]);

        setStats(statsRes.data);
        setLogs(logsRes.data || []);
        setRecentRequests(requestsRes.data || []);

        const series = chartRes.data?.data || [];
        setChartData({
          labels: chartRes.data?.labels || [],
          datasets: [
            {
              label: "Tutor Requests",
              data: series,
              backgroundColor: series.map((_, idx) =>
                idx === series.length - 1 ? "#FFC300" : "#1FAF5A"
              ),
              borderRadius: 12,
              borderSkipped: false,
              maxBarThickness: 42,
            },
          ],
        });
      } catch (err) {
        console.error("Failed to load dashboard data", err);
        setError("Could not load dashboard metrics right now.");
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-36 bg-[#F6F8FB] rounded-3xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((k) => (
            <div key={k} className="h-40 bg-[#F6F8FB] rounded-3xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="h-80 bg-[#F6F8FB] rounded-3xl lg:col-span-2" />
          <div className="h-80 bg-[#F6F8FB] rounded-3xl" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-[#FEF2F2] text-[#B91C1C] rounded-3xl font-extrabold text-sm">
        {error}
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Signature Suxess Swirl Hero Banner */}
      <SwirlBanner
        solid
        tone="purple"
        eyebrow="SUXESS OPERATIONS"
        title="Verified Tutor Marketplace Control"
        subtitle={
          stats.pending > 0
            ? `You have ${stats.pending} parent request${stats.pending > 1 ? "s" : ""} waiting for specialist matching right now.`
            : "All parent requests are up to date. Review new tutor verifications or publish a platform update."
        }
        actionLabel={stats.pending > 0 ? "Match Requests" : "Open Requests"}
        onAction={() => navigate("/admin/requests")}
      />

      {/* Mobile-Matched Bento Sparkline KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <SparklineKpiCard
          label="Registered Parents"
          value={stats.parents}
          badge="Families"
          tone="blue"
          icon="parent"
          points={[1, 2, 2.2, 3, 3.4, Math.max(2, stats.parents + 1)]}
          onClick={() => navigate("/admin/parents")}
        />
        <SparklineKpiCard
          label="Registered Tutors"
          value={stats.teachers}
          badge="Educators"
          tone="green"
          icon="tutor"
          points={[1, 1.8, 2.5, 2.9, 3.5, Math.max(2, stats.teachers + 1)]}
          onClick={() => navigate("/admin/teachers")}
        />
        <SparklineKpiCard
          label="Pending Requests"
          value={stats.pending}
          badge={stats.pending > 0 ? "Needs Match" : "Clear"}
          tone="yellow"
          icon="requests"
          points={[1, 2, 1.5, 2.4, 2, Math.max(1.2, stats.pending + 1)]}
          onClick={() => navigate("/admin/requests")}
        />
        <SparklineKpiCard
          label="Active Matches"
          value={stats.matched}
          badge="Live Lessons"
          tone="purple"
          icon="shield"
          points={[1, 1.6, 2.2, 2.8, 3.1, Math.max(1.8, stats.matched + 1)]}
          onClick={() => navigate("/admin/requests")}
        />
      </div>

      {/* Monthly Chart + Recent Requests with 1:1 Subject Covers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-[#F6F8FB] p-6 rounded-3xl lg:col-span-2 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-black text-[#14171F]">Monthly Requests</h3>
              <p className="text-xs font-bold text-[#7B8398]">
                6-month booking volume trend
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-white text-xs font-extrabold text-[#14171F]">
              Last 6 Months
            </span>
          </div>
          <div className="h-[300px] flex-1">
            <Bar options={chartOptions} data={chartData} />
          </div>
        </div>

        <div className="bg-[#F6F8FB] p-6 rounded-3xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-black text-[#14171F]">Recent Bookings</h3>
            <button
              onClick={() => navigate("/admin/requests")}
              className="text-xs font-extrabold text-[#1FAF5A] hover:underline"
            >
              See All
            </button>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto">
            {recentRequests.length > 0 ? (
              recentRequests.map((req) => (
                <div
                  key={req.id}
                  onClick={() => navigate("/admin/requests")}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-white hover:scale-[1.01] transition-transform cursor-pointer"
                >
                  <SubjectThumb subjects={req.subjects} size={48} />
                  <div className="flex-1 min-w-0">
                    <p className="font-extrabold text-[#14171F] text-sm truncate">
                      {req.subjects}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Avatar
                        name={req.parentName}
                        src={req.parentAvatarUrl}
                        size={18}
                      />
                      <p className="text-xs font-semibold text-[#7B8398] truncate">
                        {req.parentName}
                      </p>
                    </div>
                  </div>
                  <StatusPill status={req.status} />
                </div>
              ))
            ) : (
              <div className="flex-1 flex items-center justify-center text-center py-10">
                <p className="text-sm font-bold text-[#7B8398]">
                  No tutor requests submitted yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div className="bg-[#F6F8FB] rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-black text-[#14171F]">Recent Activity</h2>
            <p className="text-xs font-bold text-[#7B8398]">
              Latest verifications, matches & admin events
            </p>
          </div>
          <button
            onClick={() => navigate("/admin/logs")}
            className="px-4 py-1.5 rounded-full bg-white text-xs font-extrabold text-[#14171F] hover:bg-[#FFFBEB] transition-colors"
          >
            Full Audit Log
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-2">
            <thead>
              <tr className="text-[11px] font-extrabold uppercase tracking-wider text-[#7B8398]">
                <th className="px-4 py-2">Timestamp</th>
                <th className="px-4 py-2">Actor</th>
                <th className="px-4 py-2">Details</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="bg-white rounded-2xl">
                  <td className="px-4 py-3.5 text-xs font-bold text-[#7B8398] whitespace-nowrap rounded-l-2xl">
                    {log.timestamp}
                  </td>
                  <td className="px-4 py-3.5 text-sm font-extrabold text-[#14171F] whitespace-nowrap">
                    {log.userName}
                  </td>
                  <td className="px-4 py-3.5 text-sm font-semibold text-[#454C5E] rounded-r-2xl">
                    {log.details}
                  </td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td
                    colSpan="3"
                    className="px-4 py-8 text-center text-sm font-bold text-[#7B8398] bg-white rounded-2xl"
                  >
                    No recent activity recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
