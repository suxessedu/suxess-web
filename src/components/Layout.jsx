import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import SuxessIcon from "./ui/SuxessIcon";
import { Avatar } from "./ui/AdminPrimitives";
import { useFeedback } from "../context/FeedbackContext";

const NAV_ITEMS = [
  { to: "/admin", end: true, label: "Overview", icon: "dashboard" },
  { to: "/admin/requests", label: "Tutor Requests", icon: "requests" },
  { to: "/admin/teachers", label: "Tutors", icon: "tutor" },
  { to: "/admin/parents", label: "Parents", icon: "parent" },
  { to: "/admin/analytics", label: "Analytics", icon: "analytics" },
  { to: "/admin/lesson-logs", label: "Lesson Logs", icon: "lesson" },
  { to: "/admin/news", label: "Posts & News", icon: "article" },
  { to: "/admin/logs", label: "Activity Logs", icon: "logs" },
  { to: "/admin/admin-management", label: "Admins", icon: "shield" },
];

const PAGE_TITLES = {
  "/admin": { title: "Overview", sub: "Live marketplace pulse & activity" },
  "/admin/requests": { title: "Tutor Requests", sub: "Match verified families with specialists" },
  "/admin/teachers": { title: "Tutors Directory", sub: "Verify NINs, review profiles & manage educators" },
  "/admin/parents": { title: "Parents & Families", sub: "Manage family accounts & Suxess Assured status" },
  "/admin/analytics": { title: "Platform Analytics", sub: "Subject demand & top educator performance" },
  "/admin/lesson-logs": { title: "Lesson Logs", sub: "Verified study hours & session notes" },
  "/admin/news": { title: "Posts & Broadcasts", sub: "Publish mobile articles & push announcements" },
  "/admin/logs": { title: "Activity Audit Trail", sub: "System-wide security & admin actions" },
  "/admin/admin-management": { title: "Admin Team", sub: "Manage privileged workspace operators" },
};

function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { confirmModal } = useFeedback();

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.title = "Suxess — Admin Studio";
    setSidebarOpen(false);
  }, [location.pathname]);

  const meta = PAGE_TITLES[location.pathname] || {
    title: "Admin Workspace",
    sub: "Suxess Operations",
  };

  const handleLogout = async () => {
    const ok = await confirmModal({
      title: "Sign Out of Admin?",
      message: "You can sign back in anytime with your admin credentials.",
      confirmLabel: "Sign Out",
      cancelLabel: "Stay Signed In",
      tone: "yellow",
    });
    if (!ok) return;
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white text-[#14171F] flex relative overflow-x-clip">
      {/* Subtle Top Ambient Wash matching mobile AmbientGlowBackdrop */}
      <div
        className="pointer-events-none fixed top-0 left-0 right-0 h-64 z-0"
        style={{
          background:
            "radial-gradient(65% 90% at 22% 0%, rgba(255,195,0,0.10) 0%, rgba(31,175,90,0.05) 48%, rgba(255,255,255,0) 100%)",
        }}
      />

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-[#14171F]/35 backdrop-blur-[2px] z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Floating Soft Capsule Sidebar Rail */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-[272px] p-3 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-full bg-[#F6F8FB] rounded-3xl flex flex-col p-4">
          {/* Brand Header */}
          <div className="flex items-center justify-between px-2 py-2 mb-3">
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpeg"
                alt="Suxess"
                className="w-10 h-10 rounded-2xl object-cover bg-white"
              />
              <div>
                <span className="block text-lg font-black text-[#14171F] leading-none">
                  Suxess
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#7B8398]">
                  Admin Studio
                </span>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden w-8 h-8 rounded-full bg-white flex items-center justify-center"
            >
              <SuxessIcon name="close" size={15} color="#14171F" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 space-y-1 overflow-y-auto pr-0.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm transition-all ${
                    isActive
                      ? "bg-[#FFC300] text-[#14171F] font-black"
                      : "text-[#454C5E] font-bold hover:bg-white hover:text-[#14171F]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <SuxessIcon
                      name={item.icon}
                      size={19}
                      color="#14171F"
                      accentColor={isActive ? "#FFFFFF" : "#FFC300"}
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Admin Profile Pill Footer */}
          <div className="mt-3 bg-white rounded-2xl p-3 flex items-center gap-3">
            <Avatar
              name={user?.fullName || "Admin"}
              src={user?.avatarUrl}
              size={40}
              verified
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-extrabold text-[#14171F] truncate">
                {user?.fullName || "Admin"}
              </p>
              <p className="text-[11px] font-bold text-[#7B8398] truncate">
                {user?.email || "Operator"}
              </p>
            </div>
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="w-9 h-9 rounded-full bg-[#FEF2F2] hover:bg-[#FEE2E2] flex items-center justify-center transition-colors"
            >
              <SuxessIcon name="logout" size={16} color="#DC2626" accentColor="#FCA5A5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col lg:pl-[272px] min-h-screen">
        {/* Clean Editorial Top Utility Row matching mobile HomeTab */}
        <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-10 h-10 rounded-full bg-[#F6F8FB] flex items-center justify-center"
            >
              <SuxessIcon name="menu" size={19} color="#14171F" />
            </button>

            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#14171F] leading-tight">
                {meta.title}
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-[#7B8398] hidden sm:block">
                {meta.sub}
              </p>
            </div>
          </div>

          {/* Mobile-Inspired Conjoined Quick Utility Pill (Requests + Posts/Article) */}
          <div className="flex items-center gap-1.5 bg-[#F6F8FB] p-1.5 rounded-full">
            <button
              onClick={() => navigate("/admin/requests")}
              title="Tutor Requests"
              className="w-9 h-9 rounded-full bg-white hover:bg-[#FFFBEB] flex items-center justify-center transition-colors"
            >
              <SuxessIcon name="requests" size={17} color="#14171F" accentColor="#FFC300" />
            </button>
            <button
              onClick={() => navigate("/admin/news")}
              title="Posts & Announcements"
              className="w-9 h-9 rounded-full hover:bg-white flex items-center justify-center transition-colors"
            >
              <SuxessIcon name="article" size={17} color="#14171F" accentColor="#FFC300" />
            </button>
          </div>
        </header>

        <main className="flex-1 px-5 sm:px-8 pb-10 pt-2 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
