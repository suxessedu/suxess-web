import React, { useState, useEffect } from "react";
import api from "../services/api";
import SuxessIcon from "../components/ui/SuxessIcon";
import { Avatar, SwirlBanner, SwirlCorner } from "../components/ui/AdminPrimitives";
import { useFeedback } from "../context/FeedbackContext";

function AdminManagement() {
  const { confirmModal, showToast } = useFeedback();
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/list-admins");
      setAdmins(res.data || []);
    } catch {
      showToast({
        title: "Could Not Load Admins",
        message: "Please refresh the page to try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (admin) => {
    const ok = await confirmModal({
      title: `Remove ${admin.name}?`,
      message: `Revoke administrator privileges for ${admin.name} (${admin.email})? This action takes effect immediately.`,
      confirmLabel: "Remove Admin",
      cancelLabel: "Cancel",
      tone: "danger",
    });
    if (!ok) return;

    try {
      await api.delete(`/admin/delete-admin/${admin.id}`);
      fetchAdmins();
      showToast({
        title: "Admin Removed",
        message: `${admin.name} no longer has admin access.`,
        type: "info",
      });
    } catch (error) {
      showToast({
        title: "Could Not Remove Admin",
        message: error.response?.data?.message || "Please try again.",
        type: "error",
      });
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/admin/create-new-admin", formData);
      setShowModal(false);
      setFormData({ fullName: "", email: "", password: "" });
      fetchAdmins();
      showToast({
        title: "Admin Invited!",
        message: `${formData.fullName} can now sign in to the Admin Studio.`,
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Creation Failed",
        message: error.response?.data?.message || "Could not create admin.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <SwirlBanner
        tone="purple"
        eyebrow="WORKSPACE SECURITY"
        title="Administrator Team"
        subtitle="Manage team members authorized to approve NINs, match tutors, and publish broadcasts."
        rightSlot={
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#14171F] text-white text-xs font-black hover:opacity-90 shrink-0"
          >
            <SuxessIcon name="plus" size={15} color="#FFFFFF" accentColor="#FFC300" />
            Add New Admin
          </button>
        }
      />

      <div className="bg-[#F6F8FB] rounded-3xl p-4 sm:p-6">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            {[1, 2].map((k) => (
              <div key={k} className="h-16 bg-white rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-y-2.5">
              <thead>
                <tr className="text-[11px] font-extrabold uppercase tracking-wider text-[#7B8398]">
                  <th className="px-4 py-2">Operator</th>
                  <th className="px-4 py-2">Email</th>
                  <th className="px-4 py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin) => (
                  <tr key={admin.id} className="bg-white rounded-2xl">
                    <td className="px-4 py-3.5 rounded-l-2xl">
                      <div className="flex items-center gap-3">
                        <Avatar name={admin.name} size={38} verified />
                        <span className="font-extrabold text-sm text-[#14171F]">
                          {admin.name}
                        </span>
                        {admin.isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#EFFBF3] text-[#15803D] text-[11px] font-black">
                            You
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm font-bold text-[#454C5E]">
                      {admin.email}
                    </td>
                    <td className="px-4 py-3.5 text-right rounded-r-2xl">
                      {!admin.isCurrent && (
                        <button
                          onClick={() => handleDelete(admin)}
                          title="Remove Admin"
                          className="w-9 h-9 rounded-full bg-[#FEF2F2] hover:bg-[#FEE2E2] inline-flex items-center justify-center transition-colors"
                        >
                          <SuxessIcon
                            name="trash"
                            size={16}
                            color="#DC2626"
                            accentColor="#FCA5A5"
                          />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Admin Custom Rounded-3xl Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#14171F]/40 backdrop-blur-[2px]"
            onClick={() => setShowModal(false)}
          />

          <div className="relative z-10 w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-[0_24px_60px_rgba(20,23,31,0.18)] overflow-hidden animate-scale-in">
            <SwirlCorner color="#8A4FFF" opacity={0.14} size={120} />

            <div className="relative z-10 flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#F5F2FF] flex items-center justify-center">
                  <SuxessIcon name="shield" size={22} color="#14171F" accentColor="#8A4FFF" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-[#14171F]">Add New Admin</h3>
                  <p className="text-xs font-bold text-[#7B8398]">
                    Grant full Suxess Admin Studio access
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full bg-[#F6F8FB] flex items-center justify-center"
              >
                <SuxessIcon name="close" size={14} color="#14171F" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="relative z-10 space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#454C5E] mb-1.5 ml-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  placeholder="e.g. Chidinma Okafor"
                  className="w-full h-12 px-4 rounded-2xl bg-[#F6F8FB] focus:bg-[#FFFBEB] text-sm font-bold text-[#14171F] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#454C5E] mb-1.5 ml-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="operator@suxessedu.com"
                  className="w-full h-12 px-4 rounded-2xl bg-[#F6F8FB] focus:bg-[#FFFBEB] text-sm font-bold text-[#14171F] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#454C5E] mb-1.5 ml-1">
                  Temporary Password
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="Minimum 6 characters"
                  className="w-full h-12 px-4 rounded-2xl bg-[#F6F8FB] focus:bg-[#FFFBEB] text-sm font-bold text-[#14171F] outline-none"
                />
              </div>

              <div className="pt-2 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 h-11 rounded-full bg-[#F6F8FB] text-[#454C5E] text-xs font-extrabold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 h-11 rounded-full bg-[#FFC300] hover:bg-[#E0A800] text-[#14171F] text-xs font-black disabled:opacity-60"
                >
                  {submitting ? "Creating..." : "Create Admin"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminManagement;
