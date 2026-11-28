import React, { useState, useEffect, useCallback } from "react";
import api from "../services/api";
import SuxessIcon from "../components/ui/SuxessIcon";
import {
  Avatar,
  SlideOverDrawer,
  StatusPill,
} from "../components/ui/AdminPrimitives";
import { useFeedback } from "../context/FeedbackContext";

const PORTRAIT_BACKDROPS = [
  "#FFE69C",
  "#CBEFD9",
  "#E2D4FC",
  "#CFE8FA",
  "#FFD9C9",
];

const modeLabel = (mode) => {
  if (mode === "online") return "Online Live";
  if (mode === "physical") return "Home Visit";
  return "Hybrid (Both)";
};

function TeacherDetailDrawer({ teacher, onClose, onVerify, onToggleSuspend }) {
  if (!teacher) return null;

  return (
    <SlideOverDrawer
      open={Boolean(teacher)}
      onClose={onClose}
      title="Tutor Profile"
      subtitle={teacher.email}
      footer={
        <div className="flex gap-2.5">
          {teacher.verificationStatus === "Pending" && (
            <button
              onClick={() => onVerify(teacher)}
              className="flex-1 h-11 rounded-full bg-[#1FAF5A] text-white text-xs font-black hover:bg-[#158844] transition-colors"
            >
              Approve NIN
            </button>
          )}
          <button
            onClick={() => onToggleSuspend(teacher)}
            className={`flex-1 h-11 rounded-full text-xs font-black transition-colors ${
              teacher.isSuspended
                ? "bg-[#EFFBF3] text-[#15803D]"
                : "bg-[#FEF2F2] text-[#B91C1C]"
            }`}
          >
            {teacher.isSuspended ? "Reinstate Tutor" : "Suspend Tutor"}
          </button>
        </div>
      }
    >
      {/* Portrait Header matching mobile TutorProfileSheet */}
      <div className="bg-[#EFFBF3] rounded-3xl p-5 flex flex-col items-center text-center">
        <Avatar
          name={teacher.name}
          src={teacher.avatarUrl}
          size={86}
          verified={teacher.verificationStatus === "Verified"}
        />
        <h3 className="text-lg font-black text-[#14171F] mt-3">{teacher.name}</h3>
        <p className="text-xs font-bold text-[#454C5E] mt-0.5">
          {teacher.qualification || "Educator"}
        </p>
        <div className="flex items-center gap-2 mt-2.5">
          <StatusPill
            status={teacher.isSuspended ? "Suspended" : teacher.verificationStatus}
          />
          {teacher.averageRating > 0 && (
            <span className="px-3 py-1 rounded-full bg-white text-xs font-black text-[#14171F]">
              ★ {teacher.averageRating} ({teacher.ratingCount})
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
          <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
            Delivery Mode
          </span>
          <p className="text-sm font-extrabold text-[#14171F] mt-1">
            {modeLabel(teacher.tutoringMode)}
          </p>
        </div>
        <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
          <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
            Phone
          </span>
          <p className="text-sm font-extrabold text-[#14171F] mt-1">
            {teacher.phone || "Not submitted"}
          </p>
        </div>
      </div>

      <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
        <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
          NIN ({teacher.kycProvider || "Encrypted"})
        </span>
        <p className="text-sm font-black text-[#14171F] tracking-wider mt-1">
          {teacher.nin || "Not submitted"}
        </p>
      </div>

      <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
        <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
          Specialist Subjects
        </span>
        <p className="text-sm font-extrabold text-[#14171F] mt-1">
          {teacher.subjects || "Not set"}
        </p>
      </div>

      {teacher.experience && teacher.experience !== "N/A" && (
        <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
          <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
            Bio & Experience
          </span>
          <p className="text-sm font-semibold text-[#454C5E] mt-1 leading-relaxed">
            {teacher.experience}
          </p>
        </div>
      )}

      {teacher.homeAddress && (
        <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
          <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
            Base Area
          </span>
          <p className="text-sm font-semibold text-[#14171F] mt-1">
            {teacher.homeAddress}
          </p>
        </div>
      )}

      {(teacher.bankName || teacher.accountNumber) && (
        <div className="bg-[#FFFBEB] rounded-2xl p-3.5">
          <span className="block text-[10px] font-black uppercase tracking-wider text-[#92400E]">
            Payout Bank Account
          </span>
          <p className="text-sm font-extrabold text-[#14171F] mt-1">
            {teacher.bankName || "Bank"} • {teacher.accountNumber || "—"}
          </p>
        </div>
      )}
    </SlideOverDrawer>
  );
}

function Teachers() {
  const { confirmModal, showToast } = useFeedback();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewTeacher, setViewTeacher] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/teachers");
      const list = res.data || [];
      setTeachers(list);
      setViewTeacher((prev) =>
        prev ? list.find((item) => item.id === prev.id) || null : null
      );
    } catch {
      // handled gracefully
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleVerify = async (teacher) => {
    const ok = await confirmModal({
      title: `Approve ${teacher.name}?`,
      message: `This marks ${teacher.name}'s NIN as Verified, sends an instant push notification, and unlocks their tutor workspace.`,
      confirmLabel: "Approve Tutor",
      cancelLabel: "Cancel",
      tone: "green",
    });
    if (!ok) return;

    try {
      await api.post(`/admin/users/${teacher.id}/verify`);
      fetchData();
      showToast({
        title: "Tutor Approved!",
        message: `${teacher.name} is now a Verified Suxess Educator.`,
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Verification Failed",
        message: error.response?.data?.message || "Could not verify tutor.",
        type: "error",
      });
    }
  };

  const handleToggleSuspend = async (teacher) => {
    const action = teacher.isSuspended ? "Reinstate" : "Suspend";
    const ok = await confirmModal({
      title: `${action} ${teacher.name}?`,
      message: teacher.isSuspended
        ? `Restore ${teacher.name}'s access to student requests and their public tutor card?`
        : `Temporarily suspend ${teacher.name} from logging in or appearing in parent searches?`,
      confirmLabel: action,
      cancelLabel: "Cancel",
      tone: teacher.isSuspended ? "green" : "danger",
    });
    if (!ok) return;

    try {
      await api.post(`/admin/users/${teacher.id}/toggle-suspend`);
      fetchData();
      showToast({
        title: `Tutor ${teacher.isSuspended ? "Reinstated" : "Suspended"}`,
        message: `${teacher.name}'s account status has been updated.`,
        type: "info",
      });
    } catch (error) {
      showToast({
        title: "Update Failed",
        message: error.response?.data?.message || "Please try again.",
        type: "error",
      });
    }
  };

  const filteredTeachers = teachers.filter((t) => {
    if (filter === "Pending" && t.verificationStatus !== "Pending") return false;
    if (filter === "Verified" && t.verificationStatus !== "Verified") return false;
    if (filter === "Suspended" && !t.isSuspended) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${t.name} ${t.email} ${t.subjects} ${t.qualification}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-5 animate-fade-up">
      {/* Search & Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 bg-[#F6F8FB] rounded-full px-4 h-12 w-full md:max-w-sm">
          <SuxessIcon name="search" size={18} color="#7B8398" accentColor="#FFC300" />
          <input
            type="text"
            placeholder="Search tutor name, email, or subject..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm font-bold text-[#14171F] outline-none placeholder:text-[#9CA3AF]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {["All", "Pending", "Verified", "Suspended"].map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold transition-colors ${
                  active
                    ? "bg-[#1FAF5A] text-white"
                    : "bg-[#F6F8FB] text-[#454C5E] hover:bg-[#EEF2F7]"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {/* Deen-Connect Split Portrait Tutor Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((k) => (
            <div key={k} className="h-56 bg-[#F6F8FB] rounded-3xl" />
          ))}
        </div>
      ) : filteredTeachers.length === 0 ? (
        <div className="bg-[#F6F8FB] rounded-3xl p-12 text-center">
          <p className="text-base font-black text-[#14171F]">No Tutors Found</p>
          <p className="text-xs font-semibold text-[#7B8398] mt-1">
            Adjust your filter or search query to see registered educators.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredTeachers.map((t) => {
            const portraitBg =
              PORTRAIT_BACKDROPS[(t.name || "T").charCodeAt(0) % PORTRAIT_BACKDROPS.length];

            return (
              <div
                key={t.id}
                className="bg-[#F6F8FB] rounded-3xl p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* Split Row: Info Left + Portrait Right */}
                <div className="flex items-start justify-between gap-3.5">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <StatusPill
                        status={t.isSuspended ? "Suspended" : t.verificationStatus}
                      />
                      <span className="px-2.5 py-0.5 rounded-full bg-white text-[11px] font-extrabold text-[#454C5E] capitalize">
                        {t.tutoringMode || "both"}
                      </span>
                    </div>

                    <h3 className="text-base font-black text-[#14171F] truncate">
                      {t.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#7B8398] truncate">
                      {t.email}
                    </p>
                    <p className="text-xs font-bold text-[#454C5E] line-clamp-2 mt-2">
                      {t.subjects !== "N/A"
                        ? t.subjects
                        : "Profile setup pending"}
                    </p>
                  </div>

                  {/* Right Portrait Box */}
                  <div
                    onClick={() => setViewTeacher(t)}
                    style={{ backgroundColor: portraitBg }}
                    className="w-20 h-24 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center cursor-pointer relative"
                  >
                    {t.avatarUrl ? (
                      <img
                        src={t.avatarUrl}
                        alt={t.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl font-black text-[#14171F]/75">
                        {(t.name || "T").charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>

                {/* Compact Stat Pills */}
                <div className="flex items-center gap-2 my-3.5">
                  <span className="px-3 py-1 rounded-full bg-white text-xs font-extrabold text-[#14171F]">
                    {t.assignedCount || 0} Active
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white text-xs font-extrabold text-[#15803D]">
                    {t.completedCount || 0} Done
                  </span>
                  {t.averageRating > 0 && (
                    <span className="px-3 py-1 rounded-full bg-[#FFFBEB] text-xs font-extrabold text-[#92400E] ml-auto">
                      ★ {t.averageRating}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-1">
                  {t.verificationStatus === "Pending" && (
                    <button
                      onClick={() => handleVerify(t)}
                      className="flex-1 py-2 px-3 rounded-full bg-[#FFC300] hover:bg-[#E0A800] text-[#14171F] text-xs font-black transition-colors"
                    >
                      Approve
                    </button>
                  )}

                  <button
                    onClick={() => handleToggleSuspend(t)}
                    className={`flex-1 py-2 px-3 rounded-full text-xs font-extrabold transition-colors ${
                      t.isSuspended
                        ? "bg-[#EFFBF3] text-[#15803D]"
                        : "bg-[#FEF2F2] text-[#B91C1C]"
                    }`}
                  >
                    {t.isSuspended ? "Reinstate" : "Suspend"}
                  </button>

                  <button
                    onClick={() => setViewTeacher(t)}
                    className="flex-1 py-2 px-3 rounded-full bg-white hover:bg-[#EEF2F7] text-[#14171F] text-xs font-extrabold transition-colors"
                  >
                    Profile
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <TeacherDetailDrawer
        teacher={viewTeacher}
        onClose={() => setViewTeacher(null)}
        onVerify={handleVerify}
        onToggleSuspend={handleToggleSuspend}
      />
    </div>
  );
}

export default Teachers;
