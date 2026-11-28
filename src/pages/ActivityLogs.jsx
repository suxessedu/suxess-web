import React, { useState, useEffect, useCallback } from "react";
import api from "../services/api";

function ActivityLogs() {
  const [logData, setLogData] = useState({
    logs: [],
    total: 0,
    pages: 0,
    current_page: 1,
  });
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({ start_date: "", end_date: "" });

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: currentPage });
      if (filters.start_date) params.append("start_date", filters.start_date);
      if (filters.end_date) params.append("end_date", filters.end_date);

      const response = await api.get(`/admin/logs?${params.toString()}`);
      setLogData(response.data || { logs: [], total: 0, pages: 0, current_page: 1 });
    } catch (error) {
      console.error("Failed to fetch logs", error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, filters]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    setCurrentPage(1);
  };

  const clearDates = () => {
    setFilters({ start_date: "", end_date: "" });
    setCurrentPage(1);
  };

  return (
    <div className="space-y-5 animate-fade-up">
      {/* Date Filter Pill Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F6F8FB] rounded-3xl p-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#7B8398] px-2">
            Date Range
          </span>
          <input
            type="date"
            name="start_date"
            value={filters.start_date}
            onChange={handleFilterChange}
            className="bg-white rounded-full px-4 py-2 text-xs font-bold text-[#14171F] outline-none"
          />
          <span className="text-xs font-bold text-[#7B8398]">to</span>
          <input
            type="date"
            name="end_date"
            value={filters.end_date}
            onChange={handleFilterChange}
            className="bg-white rounded-full px-4 py-2 text-xs font-bold text-[#14171F] outline-none"
          />
          {(filters.start_date || filters.end_date) && (
            <button
              onClick={clearDates}
              className="px-3.5 py-2 rounded-full bg-[#FFFBEB] text-xs font-extrabold text-[#92400E]"
            >
              Clear
            </button>
          )}
        </div>

        <span className="px-3.5 py-1.5 rounded-full bg-white text-xs font-extrabold text-[#14171F]">
          {logData.total || 0} Events
        </span>
      </div>

      {/* Audit Table */}
      <div className="bg-[#F6F8FB] rounded-3xl p-4 sm:p-6">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            {[1, 2, 3, 4, 5].map((k) => (
              <div key={k} className="h-14 bg-white rounded-2xl" />
            ))}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-separate border-spacing-y-2">
                <thead>
                  <tr className="text-[11px] font-extrabold uppercase tracking-wider text-[#7B8398]">
                    <th className="px-4 py-2">Timestamp</th>
                    <th className="px-4 py-2">Actor</th>
                    <th className="px-4 py-2">Event</th>
                    <th className="px-4 py-2 w-2/5">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {(logData.logs || []).map((log) => (
                    <tr key={log.id} className="bg-white rounded-2xl">
                      <td className="px-4 py-3.5 text-xs font-bold text-[#7B8398] whitespace-nowrap rounded-l-2xl">
                        {log.timestamp}
                      </td>
                      <td className="px-4 py-3.5 text-sm font-extrabold text-[#14171F] whitespace-nowrap">
                        {log.userName}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#F6F8FB] text-[11px] font-extrabold text-[#14171F]">
                          {log.action}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-sm font-semibold text-[#454C5E] rounded-r-2xl">
                        {log.details}
                      </td>
                    </tr>
                  ))}

                  {(!logData.logs || logData.logs.length === 0) && (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-4 py-10 text-center text-sm font-bold text-[#7B8398] bg-white rounded-2xl"
                      >
                        No activity logs found for this period.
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

export default ActivityLogs;
