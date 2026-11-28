import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import SuxessIcon from "../components/ui/SuxessIcon";
import { SwirlCorner } from "../components/ui/AdminPrimitives";
import { useFeedback } from "../context/FeedbackContext";

function AdminSetup() {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { showToast, alertModal } = useFeedback();

  const handleSetup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/auth/setup-super-admin", { fullName, password });
      setStep(2);
      showToast({
        title: "Verification Code Sent",
        message: "Check the configured Super Admin email for your 6-digit OTP.",
        type: "info",
      });
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to start admin setup.";
      setError(msg);
      await alertModal({
        title: "Setup Could Not Start",
        message: msg,
        tone: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await api.post("/auth/verify-super-admin-otp", { otp });
      if (response.data.token) {
        localStorage.setItem("authToken", response.data.token);
      }
      localStorage.setItem("user", JSON.stringify(response.data.user));
      await alertModal({
        title: "Super Admin Ready!",
        message: "Your Super Admin account has been verified and unlocked.",
        buttonLabel: "Enter Admin Studio",
        tone: "green",
      });
      navigate("/admin");
    } catch (err) {
      const msg = err.response?.data?.message || "Invalid or expired OTP.";
      setError(msg);
      await alertModal({
        title: "Verification Failed",
        message: msg,
        tone: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4 relative overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-80"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, rgba(31,175,90,0.14) 0%, rgba(255,195,0,0.10) 50%, rgba(255,255,255,0) 100%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[440px] animate-fade-up">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 rounded-3xl bg-[#EFFBF3] flex items-center justify-center mb-3">
            <SuxessIcon name="shield" size={30} color="#14171F" accentColor="#1FAF5A" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#EFFBF3] text-[#15803D] text-[11px] font-extrabold uppercase tracking-wider mb-2">
            Step {step} of 2
          </span>
          <h1 className="text-3xl font-black text-[#14171F]">Super Admin Setup</h1>
          <p className="text-sm font-semibold text-[#7B8398] mt-1">
            {step === 1
              ? "Initialize the primary Suxess administrator account."
              : "Enter the 6-digit OTP sent to the Super Admin email."}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="h-2.5 w-full bg-[#F6F8FB] rounded-full p-0.5 mb-5">
          <div
            className="h-full bg-[#1FAF5A] rounded-full transition-all duration-300"
            style={{ width: step === 1 ? "50%" : "100%" }}
          />
        </div>

        <div className="relative overflow-hidden bg-[#F6F8FB] rounded-3xl p-6 sm:p-8">
          <SwirlCorner color="#1FAF5A" opacity={0.14} size={120} />

          {step === 1 ? (
            <form onSubmit={handleSetup} className="relative z-10 space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-[#454C5E] uppercase tracking-wider mb-1.5 ml-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Bolaji Adeyemi"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="w-full h-13 px-4 rounded-2xl bg-white focus:bg-[#FFFBEB] text-[#14171F] font-bold text-sm placeholder:text-[#9CA3AF] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#454C5E] uppercase tracking-wider mb-1.5 ml-1">
                  Choose a Strong Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full h-13 pl-4 pr-12 rounded-2xl bg-white focus:bg-[#FFFBEB] text-[#14171F] font-bold text-sm placeholder:text-[#9CA3AF] outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center"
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
                <div className="bg-[#FEF2F2] text-[#B91C1C] px-4 py-3 rounded-2xl text-xs font-extrabold">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-13 rounded-full bg-[#1FAF5A] hover:bg-[#158844] text-white font-black text-sm transition-all disabled:opacity-60"
              >
                {loading ? "Sending Code..." : "Send Verification OTP"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="relative z-10 space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-[#454C5E] uppercase tracking-wider mb-1.5 ml-1">
                  6-Digit OTP Code
                </label>
                <input
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                  maxLength={6}
                  className="w-full h-13 px-4 rounded-2xl bg-white focus:bg-[#FFFBEB] text-[#14171F] font-black tracking-[0.25em] text-center text-lg placeholder:tracking-normal placeholder:font-bold placeholder:text-sm outline-none transition-colors"
                />
              </div>

              {error && (
                <div className="bg-[#FEF2F2] text-[#B91C1C] px-4 py-3 rounded-2xl text-xs font-extrabold">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-13 rounded-full bg-[#1FAF5A] hover:bg-[#158844] text-white font-black text-sm transition-all disabled:opacity-60"
              >
                {loading ? "Verifying..." : "Verify & Launch Admin"}
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full py-2 text-xs font-extrabold text-[#7B8398] hover:text-[#14171F]"
              >
                ← Change Details
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminSetup;
