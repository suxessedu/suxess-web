import React, { useState, useEffect, useCallback } from "react";
import api from "../services/api";
import SuxessIcon from "../components/ui/SuxessIcon";
import {
  Avatar,
  SlideOverDrawer,
  StatusPill,
} from "../components/ui/AdminPrimitives";
import { useFeedback } from "../context/FeedbackContext";

function ParentDetailDrawer({ parent, onClose, onVerify, onUpgrade }) {
  if (!parent) return null;

  return (
    <SlideOverDrawer
      open={Boolean(parent)}
      onClose={onClose}
      title="Parent Account"
      subtitle={parent.email}
      footer={
        <div className="flex gap-2.5">
          {parent.verificationStatus === "Pending" && (
            <button
              onClick={() => onVerify(parent)}
              className="flex-1 h-11 rounded-full bg-[#1FAF5A] text-white text-xs font-black hover:bg-[#158844]"
            >
              Approve NIN
            </button>
          )}
          {!parent.isPremium && (
            <button
              onClick={() => onUpgrade(parent)}
              className="flex-1 h-11 rounded-full bg-[#8A4FFF] text-white text-xs font-black hover:bg-[#6B31E0]"
            >
              Grant Suxess Assured
            </button>
          )}
        </div>
      }
    >
      <div className="bg-[#EFF8FF] rounded-3xl p-5 flex flex-col items-center text-center">
        <Avatar
          name={parent.name}
          src={parent.avatarUrl}
          size={82}
          verified={parent.verificationStatus === "Verified"}
        />
        <h3 className="text-lg font-black text-[#14171F] mt-3">{parent.name}</h3>
        <div className="flex items-center gap-2 mt-2">
          <StatusPill status={parent.verificationStatus} />
          {parent.isPremium && <StatusPill status="Suxess Assured" />}
        </div>
      </div>

      <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
        <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
          Email Address
        </span>
        <p className="text-sm font-extrabold text-[#14171F] mt-1">{parent.email}</p>
      </div>

      <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
        <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
          Phone Number
        </span>
        <p className="text-sm font-extrabold text-[#14171F] mt-1">
          {parent.phone || "Not submitted"}
        </p>
      </div>

      <div className="bg-[#F6F8FB] rounded-2xl p-3.5">
        <span className="block text-[10px] font-black uppercase tracking-wider text-[#7B8398]">
          Decrypted NIN
        </span>
        <p className="text-sm font-black text-[#14171F] tracking-wider mt-1">
          {parent.nin || "Not submitted"}
        </p>
      </div>
    </SlideOverDrawer>
  );
}

function Parents() {
  const { confirmModal, showToast } = useFeedback();
  const [parents, setParents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewParent, setViewParent] = useState(null);
  const [detailedParent, setDetailedParent] = useState(null);

  const fetchData = useCallback(() => {
    setLoading(true);
    api
      .get("/admin/parents")
      .then((res) => {
        setParents(res.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (viewParent) {
      api
        .get(`/admin/parents/${viewParent.id}`)
        .then((res) => setDetailedParent({ ...viewParent, ...res.data }))
        .catch(() => setDetailedParent(viewParent));
    } else {
      setDetailedParent(null);
    }
  }, [viewParent]);

  const handleVerify = async (parent) => {
    const ok = await confirmModal({
      title: `Approve ${parent.name}?`,
      message: `Confirm NIN verification for ${parent.name} and send an approval notification?`,
      confirmLabel: "Approve Parent",
      cancelLabel: "Cancel",
      tone: "green",
    });
    if (!ok) return;

    try {
      await api.post(`/admin/users/${parent.id}/verify`);
      fetchData();
      setViewParent(null);
      showToast({
        title: "Parent Verified",
        message: `${parent.name}'s safety badge is now active.`,
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Verification Failed",
        message: error.response?.data?.message || "Please try again.",
        type: "error",
      });
    }
  };

  const handleUpgrade = async (parent) => {
    const ok = await confirmModal({
      title: `Upgrade ${parent.name} to Suxess Assured?`,
      message:
        "This enables Priority Tutor Vetting & 1-on-1 Advisor status on their family account.",
      confirmLabel: "Upgrade to Assured",
      cancelLabel: "Cancel",
      tone: "purple",
    });
    if (!ok) return;

    try {
      await api.post(`/admin/users/${parent.id}/upgrade-premium`);
      fetchData();
      setViewParent(null);
      showToast({
        title: "Upgraded to Suxess Assured!",
        message: `${parent.name} now has premium family status.`,
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Upgrade Failed",
        message: error.response?.data?.message || "Please try again.",
        type: "error",
      });
    }
  };

  const filteredParents = parents.filter((p) => {
    if (filter === "Pending" && p.verificationStatus !== "Pending") return false;
    if (filter === "Verified" && p.verificationStatus !== "Verified") return false;
    if (filter === "Assured" && !p.isPremium) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${p.name} ${p.email} ${p.phone || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-5 animate-fade-up">
      {/* Search + Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 bg-[#F6F8FB] rounded-full px-4 h-12 w-full md:max-w-sm">
          <SuxessIcon name="search" size={18} color="#7B8398" accentColor="#FFC300" />
          <input
            type="text"
            placeholder="Search parent name, email, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm font-bold text-[#14171F] outline-none placeholder:text-[#9CA3AF]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {["All", "Pending", "Verified", "Assured"].map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold transition-colors ${
                  active
                    ? "bg-[#FFC300] text-[#14171F]"
                    : "bg-[#F6F8FB] text-[#454C5E] hover:bg-[#EEF2F7]"
                }`}
              >
                {f === "Assured" ? "Suxess Assured" : f}
              </button>
            );
          })}
        </div>
      </div>

      {/* Borderless Family Table */}
      <div className="bg-[#F6F8FB] rounded-3xl p-4 sm:p-6">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            {[1, 2, 3, 4].map((k) => (
              <div key={k} className="h-16 bg-white rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-y-2.5">
              <thead>
                <tr className="text-[11px] font-extrabold uppercase tracking-wider text-[#7B8398]">
                  <th className="px-4 py-2">Parent</th>
                  <th className="px-4 py-2">Contact</th>
                  <th className="px-4 py-2">Tier</th>
                  <th className="px-4 py-2">Bookings</th>
                  <th className="px-4 py-2">Safety</th>
                  <th className="px-4 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredParents.map((p) => (
                  <tr key={p.id} className="bg-white rounded-2xl">
                    <td className="px-4 py-3.5 rounded-l-2xl">
                      <div className="flex items-center gap-3">
                        <Avatar
                          name={p.name}
                          src={p.avatarUrl}
                          size={40}
                          verified={p.verificationStatus === "Verified"}
                        />
                        <span className="font-extrabold text-sm text-[#14171F]">
                          {p.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-bold text-[#14171F]">{p.email}</p>
                      <p className="text-xs font-semibold text-[#7B8398]">
                        {p.phone || "No phone yet"}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusPill
                        status={p.isPremium ? "Suxess Assured" : "Standard"}
                      />
                    </td>
                    <td className="px-4 py-3.5 text-sm font-black text-[#14171F]">
                      {p.requestCount || 0}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusPill status={p.verificationStatus} />
                    </td>
                    <td className="px-4 py-3.5 text-right rounded-r-2xl">
                      <div className="inline-flex items-center gap-2">
                        {p.verificationStatus === "Pending" && (
                          <button
                            onClick={() => handleVerify(p)}
                            className="px-3.5 py-1.5 rounded-full bg-[#EFFBF3] text-[#15803D] text-xs font-extrabold hover:bg-[#DCFCE7]"
                          >
                            Approve
                          </button>
                        )}
                        {!p.isPremium && (
                          <button
                            onClick={() => handleUpgrade(p)}
                            className="px-3.5 py-1.5 rounded-full bg-[#F5F2FF] text-[#6D28D9] text-xs font-extrabold hover:bg-[#EDE9FE]"
                          >
                            Upgrade
                          </button>
                        )}
                        <button
                          onClick={() => setViewParent(p)}
                          className="px-3.5 py-1.5 rounded-full bg-[#F6F8FB] text-[#14171F] text-xs font-extrabold hover:bg-[#EEF2F7]"
                        >
                          View
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredParents.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-4 py-10 text-center text-sm font-bold text-[#7B8398] bg-white rounded-2xl"
                    >
                      No parent accounts match your current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ParentDetailDrawer
        parent={detailedParent}
        onClose={() => setViewParent(null)}
        onVerify={handleVerify}
        onUpgrade={handleUpgrade}
      />
    </div>
  );
}

export default Parents;
