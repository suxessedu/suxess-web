import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import SuxessIcon from "../components/ui/SuxessIcon";
import { SwirlCorner } from "../components/ui/AdminPrimitives";

const FeedbackContext = createContext(null);

const MODAL_TONES = {
  yellow: {
    pillBg: "#FFFBEB",
    accent: "#FFC300",
    btnBg: "#FFC300",
    btnText: "#14171F",
    icon: "sparkles",
  },
  green: {
    pillBg: "#EFFBF3",
    accent: "#1FAF5A",
    btnBg: "#1FAF5A",
    btnText: "#FFFFFF",
    icon: "check",
  },
  purple: {
    pillBg: "#F5F2FF",
    accent: "#8A4FFF",
    btnBg: "#8A4FFF",
    btnText: "#FFFFFF",
    icon: "shield",
  },
  danger: {
    pillBg: "#FEF2F2",
    accent: "#EF4444",
    btnBg: "#EF4444",
    btnText: "#FFFFFF",
    icon: "alert",
  },
};

export function FeedbackProvider({ children }) {
  const [modalState, setModalState] = useState(null);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback(({ title, message, type = "info" }) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const confirmModal = useCallback(
    ({
      title = "Confirm Action",
      message = "",
      confirmLabel = "Confirm",
      cancelLabel = "Cancel",
      tone = "yellow",
    }) => {
      return new Promise((resolve) => {
        setModalState({
          kind: "confirm",
          title,
          message,
          confirmLabel,
          cancelLabel,
          tone,
          resolve,
        });
      });
    },
    []
  );

  const alertModal = useCallback(
    ({
      title = "Notice",
      message = "",
      buttonLabel = "Got It",
      tone = "yellow",
    }) => {
      return new Promise((resolve) => {
        setModalState({
          kind: "alert",
          title,
          message,
          confirmLabel: buttonLabel,
          tone,
          resolve,
        });
      });
    },
    []
  );

  const closeModal = useCallback(
    (result) => {
      if (modalState?.resolve) {
        modalState.resolve(result);
      }
      setModalState(null);
    },
    [modalState]
  );

  useEffect(() => {
    if (!modalState) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalState, closeModal]);

  const activeTone = modalState ? MODAL_TONES[modalState.tone] || MODAL_TONES.yellow : null;

  return (
    <FeedbackContext.Provider value={{ showToast, confirmModal, alertModal }}>
      {children}

      {/* Floating Toast Pills (Top-Right, matching mobile ToastContext) */}
      <div className="fixed top-4 right-4 z-[80] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((toast) => {
          const isSuccess = toast.type === "success";
          const isError = toast.type === "error";
          const iconBg = isSuccess
            ? "#EFFBF3"
            : isError
            ? "#FEF2F2"
            : "#FFFBEB";
          const accent = isSuccess
            ? "#1FAF5A"
            : isError
            ? "#EF4444"
            : "#FFC300";

          return (
            <div
              key={toast.id}
              className="pointer-events-auto flex items-start gap-3 bg-white rounded-2xl p-4 shadow-[0_12px_32px_rgba(20,23,31,0.12)] animate-fade-up"
            >
              <div
                style={{ backgroundColor: iconBg }}
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              >
                <SuxessIcon
                  name={isSuccess ? "check" : isError ? "alert" : "sparkles"}
                  size={18}
                  color="#14171F"
                  accentColor={accent}
                />
              </div>
              <div className="flex-1 min-w-0">
                {toast.title && (
                  <p className="text-sm font-black text-[#14171F] leading-snug">
                    {toast.title}
                  </p>
                )}
                {toast.message && (
                  <p className="text-xs font-semibold text-[#454C5E] mt-0.5 leading-relaxed">
                    {toast.message}
                  </p>
                )}
              </div>
              <button
                onClick={() => dismissToast(toast.id)}
                className="text-[#7B8398] hover:text-[#14171F] p-1 rounded-full"
              >
                <SuxessIcon name="close" size={14} color="#7B8398" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Custom Suxess Modal Dialog (Replaces ALL window.alert & window.confirm) */}
      {modalState && activeTone && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#14171F]/40 backdrop-blur-[2px]"
            onClick={() => closeModal(false)}
          />

          <div className="relative z-10 w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-[0_24px_60px_rgba(20,23,31,0.18)] overflow-hidden animate-scale-in">
            <SwirlCorner color={activeTone.accent} opacity={0.14} size={120} />

            <div className="relative z-10">
              <div
                style={{ backgroundColor: activeTone.pillBg }}
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              >
                <SuxessIcon
                  name={activeTone.icon}
                  size={24}
                  color="#14171F"
                  accentColor={activeTone.accent}
                />
              </div>

              <h3 className="text-xl font-black text-[#14171F] leading-snug">
                {modalState.title}
              </h3>
              {modalState.message && (
                <p className="text-sm font-semibold text-[#454C5E] mt-2 leading-relaxed">
                  {modalState.message}
                </p>
              )}

              <div className="mt-6 flex items-center justify-end gap-2.5">
                {modalState.kind === "confirm" && (
                  <button
                    type="button"
                    onClick={() => closeModal(false)}
                    className="px-5 py-2.5 rounded-full bg-[#F6F8FB] hover:bg-[#EEF2F7] text-[#454C5E] text-sm font-extrabold transition-colors"
                  >
                    {modalState.cancelLabel || "Cancel"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => closeModal(true)}
                  style={{
                    backgroundColor: activeTone.btnBg,
                    color: activeTone.btnText,
                  }}
                  className="px-6 py-2.5 rounded-full text-sm font-black hover:brightness-95 active:scale-[0.98] transition-all"
                >
                  {modalState.confirmLabel || "OK"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const ctx = useContext(FeedbackContext);
  if (!ctx) {
    throw new Error("useFeedback must be used within FeedbackProvider");
  }
  return ctx;
}
