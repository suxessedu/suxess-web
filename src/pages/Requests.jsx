import React, { useState, useEffect, useCallback } from "react";
import api from "../services/api";
import SuxessIcon from "../components/ui/SuxessIcon";
import {
  Avatar,
  SlideOverDrawer,
  StatusPill,
  SubjectThumb,
} from "../components/ui/AdminPrimitives";
import { useFeedback } from "../context/FeedbackContext";

const STATUS_FILTERS = [
  "All",
  "Pending",
  "Confirming Payment",
  "Pending Acceptance",
  "Matched",
  "Completed",
];

function MatchDrawer({ request, onClose, onMatch }) {
  const { showToast } = useFeedback();
  const [suggestedTeachers, setSuggestedTeachers] = useState([]);
  const [allTeachers, setAllTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [mode, setMode] = useState("recommendations");
  const [searchQuery, setSearchQuery] = useState("");
  const [matching, setMatching] = useState(false);

  useEffect(() => {
    if (!request) return;
    setLoading(true);
    setSelectedTeacher("");
    setMode("recommendations");
    api
      .get(`/admin/requests/${request.id}/suggest-teachers`)
      .then((res) => {
        const list = res.data || [];
        setSuggestedTeachers(list);
        if (list.length > 0 && list[0].isShortlisted) {
          setSelectedTeacher(list[0].id);
        }
        if (list.length === 0) setMode("browse");
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [request]);

  useEffect(() => {
    if (mode === "browse" && allTeachers.length === 0) {
      setLoading(true);
      api
        .get("/admin/teachers")
        .then((res) => {
          setAllTeachers(
            (res.data || []).filter(
              (t) => t.verificationStatus === "Verified" && !t.isSuspended
            )
          );
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [mode, allTeachers.length]);

  const handleConfirm = async () => {
    if (!selectedTeacher) {
      showToast({
        title: "Choose a Tutor",
        message: "Tap any tutor card below before confirming the match.",
        type: "error",
      });
      return;
    }
    setMatching(true);
    try {
      await onMatch(request.id, selectedTeacher);
    } finally {
      setMatching(false);
    }
  };

  if (!request) return null;

  const shortlisted = suggestedTeachers.filter((t) => t.isShortlisted);
  const recommended = suggestedTeachers.filter((t) => !t.isShortlisted);
  const filteredBrowse = allTeachers.filter(
    (t) =>
      (t.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.subjects || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderTutorOption = (t) => {
    const active = String(selectedTeacher) === String(t.id);
    return (
      <div
        key={t.id}
        onClick={() => setSelectedTeacher(t.id)}
        className={`flex items-center gap-3 p-3.5 rounded-2xl cursor-pointer transition-all ${
          active ? "bg-[#FFFBEB]" : "bg-[#F6F8FB] hover:bg-[#EEF2F7]"
        }`}
      >
        <Avatar name={t.name} src={t.avatarUrl} size={46} verified />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-black text-[#14171F] truncate">{t.name}</p>
            {t.averageRating > 0 && (
              <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[#92400E] bg-white px-2 py-0.5 rounded-full">
                ★ {t.averageRating}
              </span>
            )}
          </div>
          <p className="text-xs font-semibold text-[#454C5E] truncate mt-0.5">
            {t.subjects}
          </p>
          {(t.matchScore != null || t.distanceKm != null) && (
            <p className="text-[11px] font-extrabold text-[#1FAF5A] mt-0.5">
              {t.matchScore != null ? `${t.matchScore}% match` : ""}
              {t.distanceKm != null ? ` • ${t.distanceKm} km away` : ""}
            </p>
          )}
        </div>
        <div
          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
            active ? "bg-[#FFC300]" : "bg-white"
          }`}
        >
          {active && <SuxessIcon name="check" size={14} color="#14171F" accentColor="#FFFFFF" />}
        </div>
      </div>
    );
  };

  return (
    <SlideOverDrawer
      open={Boolean(request)}
      onClose={onClose}
      title={`Match Request #${request.id}`}
      subtitle={`${request.studentName} • ${request.studentGrade}`}
      footer={
        <button
          onClick={handleConfirm}
          disabled={!selectedTeacher || matching}
          className="w-full h-12 rounded-full bg-[#1FAF5A] hover:bg-[#158844] text-white font-black text-sm disabled:opacity-50 transition-all"
        >
          {matching ? "Sending Match Offer..." : "Confirm Tutor Match"}
        </button>
      }
    >
      {/* Request Summary Box */}
      <div className="bg-[#FFFBEB] rounded-2xl p-4 flex items-center gap-3">
        <SubjectThumb subjects={request.subjects} size={50} />
        <div className="min-w-0">
          <p className="text-sm font-black text-[#14171F]">{request.subjects}</p>
          <p className="text-xs font-bold text-[#454C5E] mt-0.5 capitalize">
            {request.tutoringMode || "physical"} • {request.schedule || "Flexible"}
          </p>
        </div>
      </div>

      {/* Mode Switch Pills */}
      <div className="flex gap-2 bg-[#F6F8FB] p-1.5 rounded-full">
        <button
          type="button"
          onClick={() => setMode("recommendations")}
          className={`flex-1 py-2 rounded-full text-xs font-extrabold transition-colors ${
            mode === "recommendations"
              ? "bg-[#FFC300] text-[#14171F]"
              : "text-[#7B8398] hover:text-[#14171F]"
          }`}
        >
          Smart Matches
        </button>
        <button
          type="button"
          onClick={() => setMode("browse")}
          className={`flex-1 py-2 rounded-full text-xs font-extrabold transition-colors ${
            mode === "browse"
              ? "bg-[#FFC300] text-[#14171F]"
              : "text-[#7B8398] hover:text-[#14171F]"
          }`}
        >
          All Verified Tutors
        </button>
      </div>

      {loading ? (
        <div className="space-y-2.5 animate-pulse">
          {[1, 2, 3].map((k) => (
            <div key={k} className="h-18 bg-[#F6F8FB] rounded-2xl" />
          ))}
        </div>
      ) : mode === "recommendations" ? (
        <div className="space-y-4">
          {shortlisted.length > 0 && (
            <div className="space-y-2">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#92400E]">
                Parent's Shortlisted Choice
              </p>
              {shortlisted.map(renderTutorOption)}
            </div>
          )}

          <div className="space-y-2">
            <p className="text-[11px] font-black uppercase tracking-wider text-[#7B8398]">
              Ranked Specialist Matches
            </p>
            {recommended.length > 0 ? (
              recommended.map(renderTutorOption)
            ) : (
              <div className="bg-[#F6F8FB] rounded-2xl p-6 text-center">
                <p className="text-sm font-bold text-[#7B8398] mb-3">
                  No automatic subject/location matches found.
                </p>
                <button
                  type="button"
                  onClick={() => setMode("browse")}
                  className="px-4 py-2 rounded-full bg-[#FFC300] text-[#14171F] text-xs font-black"
                >
                  Browse All Verified Tutors
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-2 bg-[#F6F8FB] rounded-full px-4 h-11">
            <SuxessIcon name="search" size={16} color="#7B8398" accentColor="#FFC300" />
            <input
              type="text"
              placeholder="Search tutor or subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm font-bold text-[#14171F] outline-none placeholder:text-[#9CA3AF]"
            />
          </div>

          <div className="space-y-2">
            {filteredBrowse.map(renderTutorOption)}
            {filteredBrowse.length === 0 && (
              <p className="text-center text-xs font-bold text-[#7B8398] py-6">
                No verified tutors match "{searchQuery}".
              </p>
            )}
          </div>
        </div>
      )}
    </SlideOverDrawer>
  );
}

function RequestDetailDrawer({ request, onClose }) {
  if (!request) return null;

  return (
    <SlideOverDrawer
      open={Boolean(request)}
      onClose={onClose}
      title={`Booking #${request.id}`}
      subtitle={`Submitted ${request.createdAt}`}
      footer={
        <button
          onClick={onClose}
          className="w-full h-11 rounded-full bg-white text-[#14171F] font-extrabold text-sm hover:bg-[#EEF2F7] transition-colors"
        >
          Close Details
        </button>
      }
    >
      <div className="bg-[#FFFBEB] rounded-2xl p-4 flex items-center gap-3.5">
        <SubjectThumb subjects={request.subjects} size={56} />
        <div className="flex-1 min-w-0">
          <StatusPill status={request.status} />
          <h3 className="text-base font-black text-[#14171F] mt-1.5">
            {request.subjects}
          </h3>
          <p className="text-xs font-bold text-[#454C5E]">
            {request.studentName} ({request.studentGrade})
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
          <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
            Schedule
          </span>
          <p className="text-sm font-extrabold text-[#14171F] mt-1">
            {request.schedule || "Flexible"}
          </p>
        </div>
        <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
          <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
            Duration
          </span>
          <p className="text-sm font-extrabold text-[#14171F] mt-1">
            {request.duration || "—"}
          </p>
        </div>
      </div>

      <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
        <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
          Mode & Location
        </span>
        <p className="text-sm font-extrabold text-[#14171F] mt-1">
          {request.location}
        </p>
      </div>

      {request.learningGoals && (
        <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
          <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
            Learning Goals
          </span>
          <p className="text-sm font-semibold text-[#454C5E] mt-1 leading-relaxed">
            {request.learningGoals}
          </p>
        </div>
      )}

      <div className="bg-[#F6F8FB] rounded-2xl p-4 flex items-center gap-3">
        <Avatar
          name={request.parentName}
          src={request.parentAvatarUrl}
          size={42}
        />
        <div className="min-w-0">
          <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
            Parent Account
          </span>
          <p className="text-sm font-black text-[#14171F] truncate">
            {request.parentName}
          </p>
          <p className="text-xs font-semibold text-[#7B8398] truncate">
            {request.parentEmail}
          </p>
        </div>
      </div>

      {request.assignedTeacherName && (
        <div className="bg-[#EFFBF3] rounded-2xl p-4 flex items-center gap-3">
          <Avatar
            name={request.assignedTeacherName}
            src={request.assignedTeacherAvatarUrl}
            size={42}
            verified
          />
          <div className="min-w-0">
            <span className="block text-[10px] font-black uppercase tracking-wider text-[#15803D]">
              Assigned Tutor
            </span>
            <p className="text-sm font-black text-[#14171F] truncate">
              {request.assignedTeacherName}
            </p>
          </div>
        </div>
      )}
    </SlideOverDrawer>
  );
}

function Requests() {
  const { confirmModal, showToast } = useFeedback();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [matchRequest, setMatchRequest] = useState(null);
  const [viewRequest, setViewRequest] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get("/admin/requests");
      setRequests(response.data || []);
    } catch (error) {
      console.error("Failed to fetch requests", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleMatchConfirm = async (requestId, teacherId) => {
    try {
      await api.post("/admin/match", { requestId, teacherId });
      setMatchRequest(null);
      fetchData();
      showToast({
        title: "Match Offer Sent!",
        message: "Both the parent and tutor have been notified to accept.",
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Could Not Match Tutor",
        message: error.response?.data?.message || "Please try again.",
        type: "error",
      });
    }
  };

  const handleConfirmPayment = async (req) => {
    const ok = await confirmModal({
      title: `Confirm Payment for #${req.id}?`,
      message: `Verify that manual payment from ${req.parentName} (${req.subjects}) has cleared. This unlocks tutor matching immediately.`,
      confirmLabel: "Confirm Payment",
      cancelLabel: "Not Yet",
      tone: "green",
    });
    if (!ok) return;

    try {
      await api.post(`/admin/requests/${req.id}/confirm-payment`);
      fetchData();
      showToast({
        title: "Payment Confirmed",
        message: `Request #${req.id} is now open for tutor matching.`,
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Payment Confirmation Failed",
        message: error.response?.data?.message || "Please try again.",
        type: "error",
      });
    }
  };

  const filteredRequests = requests.filter((r) => {
    if (statusFilter !== "All" && r.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${r.parentName} ${r.studentName} ${r.subjects} ${r.location}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-5 animate-fade-up">
      {/* Search + Filter Pills Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 bg-[#F6F8FB] rounded-full px-4 h-12 w-full md:max-w-sm">
          <SuxessIcon name="search" size={18} color="#7B8398" accentColor="#FFC300" />
          <input
            type="text"
            placeholder="Search parent, student, or subject..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm font-bold text-[#14171F] outline-none placeholder:text-[#9CA3AF]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {STATUS_FILTERS.map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#FFC300] text-[#14171F]"
                    : "bg-[#F6F8FB] text-[#454C5E] hover:bg-[#EEF2F7]"
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>
      </div>

      {/* Request Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
          {[1, 2, 3, 4].map((k) => (
            <div key={k} className="h-52 bg-[#F6F8FB] rounded-3xl" />
          ))}
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="bg-[#F6F8FB] rounded-3xl p-12 text-center">
          <p className="text-base font-black text-[#14171F]">No Matching Requests</p>
          <p className="text-xs font-semibold text-[#7B8398] mt-1">
            Try switching the status filter or clearing your search query.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRequests.map((req) => (
            <div
              key={req.id}
              className="bg-[#F6F8FB] rounded-3xl p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <SubjectThumb subjects={req.subjects} size={54} />
                    <div className="min-w-0">
                      <h3 className="text-base font-black text-[#14171F] truncate">
                        {req.subjects}
                      </h3>
                      <p className="text-xs font-bold text-[#454C5E] truncate">
                        Student: {req.studentName} ({req.studentGrade})
                      </p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Avatar
                          name={req.parentName}
                          src={req.parentAvatarUrl}
                          size={18}
                        />
                        <span className="text-xs font-semibold text-[#7B8398] truncate">
                          {req.parentName}
                        </span>
                      </div>
                    </div>
                  </div>
                  <StatusPill status={req.status} />
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-xs font-bold text-[#454C5E]">
                    <SuxessIcon
                      name={req.tutoringMode === "online" ? "online" : "location"}
                      size={14}
                      color="#14171F"
                      accentColor="#FFC300"
                    />
                    {req.tutoringMode === "online" ? "Online Live" : req.location}
                  </span>
                  {req.schedule && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-xs font-bold text-[#454C5E]">
                      <SuxessIcon name="calendar" size={14} color="#14171F" accentColor="#1FAF5A" />
                      {req.schedule}
                    </span>
                  )}
                  {req.paymentStatus && (
                    <StatusPill status={`Payment: ${req.paymentStatus}`} />
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3">
                <div className="flex items-center gap-2">
                  {req.status === "Confirming Payment" && (
                    <button
                      onClick={() => handleConfirmPayment(req)}
                      className="px-4 py-2 rounded-full bg-[#1FAF5A] hover:bg-[#158844] text-white text-xs font-black transition-colors"
                    >
                      Confirm Payment
                    </button>
                  )}
                  {req.status === "Pending" && (
                    <button
                      onClick={() => setMatchRequest(req)}
                      className="px-4 py-2 rounded-full bg-[#FFC300] hover:bg-[#E0A800] text-[#14171F] text-xs font-black transition-colors"
                    >
                      Match Tutor
                    </button>
                  )}
                  {req.assignedTeacherName && (
                    <div className="flex items-center gap-2 bg-[#EFFBF3] px-3 py-1.5 rounded-full">
                      <Avatar
                        name={req.assignedTeacherName}
                        src={req.assignedTeacherAvatarUrl}
                        size={20}
                      />
                      <span className="text-xs font-extrabold text-[#15803D] truncate max-w-[150px]">
                        {req.assignedTeacherName}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setViewRequest(req)}
                  className="px-4 py-2 rounded-full bg-white hover:bg-[#EEF2F7] text-[#14171F] text-xs font-extrabold transition-colors"
                >
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <MatchDrawer
        request={matchRequest}
        onClose={() => setMatchRequest(null)}
        onMatch={handleMatchConfirm}
      />

      <RequestDetailDrawer
        request={viewRequest}
        onClose={() => setViewRequest(null)}
      />
    </div>
  );
}

export default Requests;
