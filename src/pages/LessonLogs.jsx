import React, { useState, useEffect, useCallback } from "react";
import api from "../services/api";
import {
  StatusPill,
  SubjectThumb,
  SwirlBanner,
} from "../components/ui/AdminPrimitives";

function LessonLogs() {
  const [logData, setLogData] = useState({
    logs: [],
    total: 0,
    pages: 0,
    current_page: 1,
  });
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get(`/admin/lesson-logs?page=${currentPage}`);
      setLogData(response.data || { logs: [], total: 0, pages: 0, current_page: 1 });
    } catch (error) {
      console.error("Failed to fetch lesson logs", error);
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const totalHours = (logData.logs || []).reduce(
    (sum, log) => sum + Number(log.duration || 0),
    0
  );

  return (
    <div className="space-y-5 animate-fade-up">
      <SwirlBanner
        tone="green"
        eyebrow="SESSION VERIFICATION"
        title="Tutor Lesson Logs"
        subtitle="Review submitted teaching hours, session notes, and parent confirmations."
        rightSlot={
          <div className="bg-white rounded-2xl px-5 py-3 text-right shrink-0">
            <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
              Hours on Page
            </span>
            <span className="text-2xl font-black text-[#14171F]">
              {totalHours.toFixed(1)}h
            </span>
          </div>
        }
      />

      <div className="bg-[#F6F8FB] rounded-3xl p-4 sm:p-6">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            {[1, 2, 3, 4].map((k) => (
              <div key={k} className="h-16 bg-white rounded-2xl" />
            ))}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-separate border-spacing-y-2.5">
                <thead>
                  <tr className="text-[11px] font-extrabold uppercase tracking-wider text-[#7B8398]">
                    <th className="px-4 py-2">Subject</th>
                    <th className="px-4 py-2">Date</th>
                    <th className="px-4 py-2">Tutor</th>
                    <th className="px-4 py-2">Duration</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2 w-1/3">Session Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {(logData.logs || []).map((log) => (
                    <tr key={log.id} className="bg-white rounded-2xl">
                      <td className="px-4 py-3 rounded-l-2xl">
                        <div className="flex items-center gap-3">
                          <SubjectThumb subjects={log.subject} size={38} />
                          <span className="text-sm font-extrabold text-[#14171F]">
                            {log.subject}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-bold text-[#7B8398] whitespace-nowrap">
                        {log.date}
                      </td>
                      <td className="px-4 py-3 text-sm font-extrabold text-[#14171F]">
                        {log.teacherName}
                      </td>
                      <td className="px-4 py-3 text-sm font-black text-[#1FAF5A]">
                        {Number(log.duration || 0).toFixed(1)} hrs
                      </td>
                      <td className="px-4 py-3">
                        <StatusPill status={log.status} />
                      </td>
                      <td
                        className="px-4 py-3 text-xs font-semibold text-[#454C5E] max-w-xs truncate rounded-r-2xl"
                        title={log.notes}
                      >
                        {log.notes || "—"}
                      </td>
                    </tr>
                  ))}

                  {(!logData.logs || logData.logs.length === 0) && (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-4 py-10 text-center text-sm font-bold text-[#7B8398] bg-white rounded-2xl"
                      >
                        No lesson logs submitted yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {logData.pages > 1 && (
              <div className="flex items-center justify-between pt-4 mt-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-5 py-2 rounded-full bg-white text-xs font-extrabold text-[#14171F] disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-xs font-extrabold text-[#7B8398]">
                  Page {logData.current_page} of {logData.pages}
                </span>
                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(logData.pages, p + 1))
                  }
                  disabled={currentPage >= logData.pages}
                  className="px-5 py-2 rounded-full bg-white text-xs font-extrabold text-[#14171F] disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default LessonLogs;
