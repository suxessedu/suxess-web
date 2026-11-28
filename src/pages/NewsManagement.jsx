import React, { useState, useEffect } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import api from "../services/api";
import SuxessIcon from "../components/ui/SuxessIcon";
import { StatusPill, SwirlBanner } from "../components/ui/AdminPrimitives";
import { useFeedback } from "../context/FeedbackContext";

const AUDIENCE_OPTIONS = [
  { key: "all", label: "All Users" },
  { key: "parent", label: "Parents Only" },
  { key: "teacher", label: "Tutors Only" },
];

function NewsManagement() {
  const { confirmModal, showToast } = useFeedback();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    targetRole: "all",
    sendPush: true,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const res = await api.get("/news/");
      setNews(res.data || []);
    } catch (error) {
      console.error("Failed to fetch news:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (item) => {
    const ok = await confirmModal({
      title: "Delete Published Post?",
      message: `"${item.title}" will be permanently removed from the mobile Posts feed.`,
      confirmLabel: "Delete Post",
      cancelLabel: "Keep Post",
      tone: "danger",
    });
    if (!ok) return;

    try {
      await api.delete(`/news/${item.id}`);
      fetchNews();
      showToast({
        title: "Post Removed",
        message: "The article has been deleted from the feed.",
        type: "info",
      });
    } catch {
      showToast({
        title: "Delete Failed",
        message: "Could not delete this post right now.",
        type: "error",
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      showToast({
        title: "Complete Your Post",
        message: "Add both a headline and article body before publishing.",
        type: "error",
      });
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/news/", formData);
      setShowForm(false);
      setFormData({ title: "", content: "", targetRole: "all", sendPush: true });
      fetchNews();
      showToast({
        title: "Post Published!",
        message: formData.sendPush
          ? "Live in the mobile Article feed and sent via push notification."
          : "Live in the mobile Article feed.",
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Publish Failed",
        message: error.response?.data?.message || "Could not publish update.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <SwirlBanner
        tone="yellow"
        eyebrow="ARTICLES & PUSH STUDIO"
        title="Publish Updates to Mobile Users"
        subtitle="Posts appear directly inside the top-right Article feed on mobile and can trigger instant push alerts."
        rightSlot={
          <button
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#14171F] text-white text-xs font-black hover:opacity-90 transition-opacity shrink-0"
          >
            <SuxessIcon
              name={showForm ? "close" : "plus"}
              size={15}
              color="#FFFFFF"
              accentColor="#FFC300"
            />
            {showForm ? "Close Composer" : "New Article Post"}
          </button>
        }
      />

      {showForm && (
        <div className="bg-[#F6F8FB] rounded-3xl p-6 sm:p-7 animate-scale-in">
          <h2 className="text-lg font-black text-[#14171F] mb-4">
            Compose Mobile Article
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#454C5E] mb-1.5 ml-1">
                Headline
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="e.g. WAEC & JAMB Prep Tutors Available Now"
                className="w-full h-13 px-4 rounded-2xl bg-white focus:bg-[#FFFBEB] text-sm font-bold text-[#14171F] outline-none placeholder:text-[#9CA3AF]"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-[#454C5E] mb-1.5 ml-1">
                Article Body
              </label>
              <div className="suxess-quill rounded-2xl overflow-hidden bg-white p-1">
                <ReactQuill
                  theme="snow"
                  value={formData.content}
                  onChange={(content) => setFormData({ ...formData, content })}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div>
                <span className="block text-xs font-extrabold uppercase tracking-wider text-[#454C5E] mb-2 ml-1">
                  Target Audience
                </span>
                <div className="flex flex-wrap gap-2">
                  {AUDIENCE_OPTIONS.map((opt) => {
                    const active = formData.targetRole === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, targetRole: opt.key })
                        }
                        className={`px-4 py-2 rounded-full text-xs font-extrabold transition-colors ${
                          active
                            ? "bg-[#FFC300] text-[#14171F]"
                            : "bg-white text-[#454C5E] hover:bg-[#EEF2F7]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="inline-flex items-center gap-3 bg-white px-4 py-3 rounded-2xl cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.sendPush}
                  onChange={(e) =>
                    setFormData({ ...formData, sendPush: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#1FAF5A]"
                />
                <span className="text-xs font-extrabold text-[#14171F]">
                  Send Instant Push Notification
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-13 rounded-full bg-[#1FAF5A] hover:bg-[#158844] text-white font-black text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-60"
            >
              <SuxessIcon name="send" size={17} color="#FFFFFF" accentColor="#FFC300" />
              {submitting ? "Publishing Article..." : "Publish Article & Notify"}
            </button>
          </form>
        </div>
      )}

      {/* Published Articles List */}
      <div className="space-y-4">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            {[1, 2].map((k) => (
              <div key={k} className="h-36 bg-[#F6F8FB] rounded-3xl" />
            ))}
          </div>
        ) : news.length === 0 ? (
          <div className="bg-[#F6F8FB] rounded-3xl p-12 text-center">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mx-auto mb-3">
              <SuxessIcon name="article" size={22} color="#14171F" accentColor="#FFC300" />
            </div>
            <h3 className="text-base font-black text-[#14171F]">
              No Articles Published Yet
            </h3>
            <p className="text-xs font-semibold text-[#7B8398] mt-1">
              Click "New Article Post" above to broadcast your first announcement.
            </p>
          </div>
        ) : (
          news.map((item) => (
            <div
              key={item.id}
              className="bg-[#F6F8FB] rounded-3xl p-6 transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <StatusPill
                      status={
                        item.targetRole === "all"
                          ? "All Users"
                          : `${item.targetRole}s`
                      }
                    />
                    <span className="text-xs font-bold text-[#7B8398]">
                      {item.createdAt} • by {item.authorName}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#14171F]">
                    {item.title}
                  </h3>
                </div>

                <button
                  onClick={() => handleDelete(item)}
                  title="Delete Post"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#FEF2F2] flex items-center justify-center transition-colors shrink-0"
                >
                  <SuxessIcon name="trash" size={16} color="#DC2626" accentColor="#FCA5A5" />
                </button>
              </div>

              <div
                className="mt-3 text-sm font-semibold text-[#454C5E] leading-relaxed bg-white rounded-2xl p-4"
                dangerouslySetInnerHTML={{ __html: item.content }}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default NewsManagement;
