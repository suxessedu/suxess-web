import React, { useState, useEffect } from "react";
import api from "../services/api";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import { SubjectThumb, SwirlBanner } from "../components/ui/AdminPrimitives";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const BRAND_CHART_COLORS = [
  "#1FAF5A",
  "#FFC300",
  "#8A4FFF",
  "#2D9CDB",
  "#F97316",
];

function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/analytics")
      .then((res) => {
        setAnalytics(res.data || { topSubjects: [], topTeachers: [] });
      })
      .catch(() => {
        setAnalytics({ topSubjects: [], topTeachers: [] });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-32 bg-[#F6F8FB] rounded-3xl" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="h-80 bg-[#F6F8FB] rounded-3xl" />
          <div className="h-80 bg-[#F6F8FB] rounded-3xl" />
        </div>
      </div>
    );
  }

  const subjects = analytics?.topSubjects || [];
  const teachers = analytics?.topTeachers || [];

  const topSubjectsData = {
    labels: subjects.map((s) => s.subject),
    datasets: [
      {
        label: "Requests",
        data: subjects.map((s) => s.count),
        backgroundColor: BRAND_CHART_COLORS,
        borderWidth: 0,
        hoverOffset: 6,
      },
    ],
  };

  const topTeachersData = {
    labels: teachers.map((t) => t.name),
    datasets: [
      {
        label: "Matched Assignments",
        data: teachers.map((t) => t.count),
        backgroundColor: "#1FAF5A",
        borderRadius: 10,
        borderSkipped: false,
        maxBarThickness: 28,
      },
    ],
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <SwirlBanner
        tone="blue"
        eyebrow="MARKETPLACE INTELLIGENCE"
        title="Subject Demand & Educator Performance"
        subtitle="Track which academic subjects families request most and see your highest-matched tutors."
      />

      {/* 1:1 Subject Demand Cards */}
      {subjects.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {subjects.map((item, idx) => (
            <div
              key={item.subject || idx}
              className="bg-[#F6F8FB] rounded-3xl p-3.5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <SubjectThumb subjects={item.subject} size={48} />
                <span className="px-2.5 py-1 rounded-full bg-white text-xs font-black text-[#14171F]">
                  {item.count} req{item.count === 1 ? "" : "s"}
                </span>
              </div>
              <p className="text-sm font-extrabold text-[#14171F] line-clamp-1">
                {item.subject}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Top Requested Subjects Doughnut */}
        <div className="bg-[#F6F8FB] rounded-3xl p-6">
          <div className="mb-4">
            <h3 className="text-lg font-black text-[#14171F]">
              Top Requested Subjects
            </h3>
            <p className="text-xs font-bold text-[#7B8398]">
              Share of family requests by subject
            </p>
          </div>

          {subjects.length > 0 ? (
            <div className="h-[300px]">
              <Doughnut
                data={topSubjectsData}
                options={{
                  maintainAspectRatio: false,
                  cutout: "64%",
                  plugins: {
                    legend: {
                      position: "bottom",
                      labels: {
                        usePointStyle: true,
                        padding: 16,
                        font: { family: "Nunito", weight: "700", size: 12 },
                      },
                    },
                  },
                }}
              />
            </div>
          ) : (
            <div className="h-[240px] flex items-center justify-center bg-white rounded-2xl">
              <p className="text-sm font-bold text-[#7B8398]">
                Subject charts appear once tutor requests are submitted.
              </p>
            </div>
          )}
        </div>

        {/* Top Performing Tutors Bar Chart */}
        <div className="bg-[#F6F8FB] rounded-3xl p-6">
          <div className="mb-4">
            <h3 className="text-lg font-black text-[#14171F]">
              Top Matched Tutors
            </h3>
            <p className="text-xs font-bold text-[#7B8398]">
              Educators ranked by matched student bookings
            </p>
          </div>

          {teachers.length > 0 ? (
            <div className="h-[300px]">
              <Bar
                data={topTeachersData}
                options={{
                  maintainAspectRatio: false,
                  indexAxis: "y",
                  plugins: { legend: { display: false } },
                  scales: {
                    x: {
                      beginAtZero: true,
                      border: { display: false },
                      grid: { color: "#EEF2F7" },
                      ticks: {
                        stepSize: 1,
                        font: { family: "Nunito", weight: "700" },
                      },
                    },
                    y: {
                      border: { display: false },
                      grid: { display: false },
                      ticks: {
                        color: "#14171F",
                        font: { family: "Nunito", weight: "800", size: 12 },
                      },
                    },
                  },
                }}
              />
            </div>
          ) : (
            <div className="h-[240px] flex items-center justify-center bg-white rounded-2xl">
              <p className="text-sm font-bold text-[#7B8398]">
                Tutor rankings appear once assignments are matched.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Analytics;
