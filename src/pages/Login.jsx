import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import SuxessIcon from "../components/ui/SuxessIcon";
import { SwirlCorner } from "../components/ui/AdminPrimitives";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await api.post("/auth/login", { email, password });
      if (response.data.user.role !== "admin") {
        setError("Access restricted. An administrator account is required.");
        setLoading(false);
        return;
      }
      if (response.data.token) {
        localStorage.setItem("authToken", response.data.token);
      }
      localStorage.setItem("user", JSON.stringify(response.data.user));
      window.location.href = "/admin";
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password. Please try again."
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4 relative overflow-hidden">
      {/* Ambient Brand Glow */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-80"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, rgba(255,195,0,0.18) 0%, rgba(31,175,90,0.08) 50%, rgba(255,255,255,0) 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[420px] animate-fade-up">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 rounded-3xl bg-[#F6F8FB] p-1.5 mb-3">
            <img
              src="/logo.jpeg"
              alt="Suxess"
              className="w-full h-full rounded-2xl object-cover"
            />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#FFFBEB] text-[#92400E] text-[11px] font-extrabold uppercase tracking-wider mb-2">
            Admin Studio
          </span>
          <h1 className="text-3xl font-black text-[#14171F] tracking-tight">
            Welcome Back
          </h1>
          <p className="text-sm font-semibold text-[#7B8398] mt-1">
            Sign in to manage verified tutors, families, and bookings.
          </p>
        </div>

        {/* Borderless Form Card */}
        <div className="relative overflow-hidden bg-[#F6F8FB] rounded-3xl p-6 sm:p-8">
          <SwirlCorner color="#FFC300" opacity={0.14} size={120} />

          <form onSubmit={handleLogin} className="relative z-10 space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-[#454C5E] uppercase tracking-wider mb-1.5 ml-1">
                Admin Email
              </label>
              <input
                type="email"
                placeholder="admin@suxessedu.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full h-13 px-4 rounded-2xl bg-white focus:bg-[#FFFBEB] text-[#14171F] font-bold text-sm placeholder:text-[#9CA3AF] outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[#454C5E] uppercase tracking-wider mb-1.5 ml-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full h-13 pl-4 pr-12 rounded-2xl bg-white focus:bg-[#FFFBEB] text-[#14171F] font-bold text-sm placeholder:text-[#9CA3AF] outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-[#7B8398] hover:text-[#14171F]"
                >
                  <SuxessIcon
                    name={showPassword ? "eye-off" : "eye"}
                    size={18}
                    color="#454C5E"
                    accentColor="#FFC300"
                  />
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2.5 bg-[#FEF2F2] text-[#B91C1C] px-4 py-3 rounded-2xl text-xs font-extrabold">
                <SuxessIcon name="alert" size={17} color="#B91C1C" accentColor="#FCA5A5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-13 rounded-full bg-[#FFC300] hover:bg-[#E0A800] text-[#14171F] font-black text-sm transition-all active:scale-[0.99] disabled:opacity-60 mt-2"
            >
              {loading ? "Signing In..." : "Sign In to Workspace"}
            </button>
          </form>
        </div>

        <div className="text-center mt-5">
          <Link
            to="/"
            className="text-xs font-extrabold text-[#7B8398] hover:text-[#14171F] transition-colors"
          >
            ← Back to Suxess Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
