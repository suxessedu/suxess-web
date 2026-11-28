import React, { useState } from "react";
import SuxessIcon from "./SuxessIcon";

const TONE_MAP = {
  green: {
    bg: "#EFFBF3",
    accent: "#1FAF5A",
    badgeBg: "#DCFCE7",
    badgeText: "#15803D",
  },
  yellow: {
    bg: "#FFFBEB",
    accent: "#E0A800",
    badgeBg: "#FEF3C7",
    badgeText: "#92400E",
  },
  purple: {
    bg: "#F5F2FF",
    accent: "#8A4FFF",
    badgeBg: "#EDE9FE",
    badgeText: "#6D28D9",
  },
  blue: {
    bg: "#EFF8FF",
    accent: "#2D9CDB",
    badgeBg: "#E0F2FE",
    badgeText: "#0369A1",
  },
  neutral: {
    bg: "#F6F8FB",
    accent: "#64748B",
    badgeBg: "#EEF2F7",
    badgeText: "#454C5E",
  },
};

const AVATAR_PALETTE = [
  "#FFE69C",
  "#CBEFD9",
  "#E2D4FC",
  "#CFE8FA",
  "#FFD9C9",
];

/**
 * Resolves any subject string into one of our 6 1:1 editorial subject covers
 */
export function getSubjectCoverUrl(subjectText = "") {
  const s = (subjectText || "").toLowerCase();
  if (
    s.includes("code") ||
    s.includes("coding") ||
    s.includes("python") ||
    s.includes("comp") ||
    s.includes("ict") ||
    s.includes("tech") ||
    s.includes("web")
  ) {
    return "/subjects/coding.jpg";
  }
  if (
    s.includes("waec") ||
    s.includes("jamb") ||
    s.includes("neco") ||
    s.includes("igcse") ||
    s.includes("sat") ||
    s.includes("exam")
  ) {
    return "/subjects/exam.jpg";
  }
  if (
    s.includes("math") ||
    s.includes("algebra") ||
    s.includes("calc") ||
    s.includes("quant") ||
    s.includes("stat") ||
    s.includes("account") ||
    s.includes("econ")
  ) {
    return "/subjects/math.jpg";
  }
  if (
    s.includes("phys") ||
    s.includes("chem") ||
    s.includes("bio") ||
    s.includes("scien")
  ) {
    return "/subjects/science.jpg";
  }
  if (
    s.includes("eng") ||
    s.includes("lit") ||
    s.includes("phonics") ||
    s.includes("french") ||
    s.includes("yoruba") ||
    s.includes("read")
  ) {
    return "/subjects/english.jpg";
  }
  return "/subjects/general.jpg";
}

/**
 * Continuous Corner Swirl SVG ("Suxess Assured" signature decorative motif)
 */
export function SwirlCorner({ color = "#FFFFFF", opacity = 0.22, size = 126 }) {
  return (
    <svg
      width={size}
      height={size * 0.92}
      viewBox="0 0 130 120"
      fill="none"
      className="pointer-events-none absolute -top-2 -right-2 select-none"
    >
      <path
        d="M36 4C68 8 90 32 82 54C75 72 50 70 50 52C50 34 80 26 108 46C126 60 128 92 112 116"
        stroke={color}
        strokeWidth="6.5"
        strokeLinecap="round"
        opacity={opacity}
      />
    </svg>
  );
}

/**
 * Borderless Pastel / Solid Swirl Banner Card matching mobile's SwirlPromoCard & DecoCard
 */
export function SwirlBanner({
  eyebrow,
  title,
  subtitle,
  tone = "purple",
  solid = false,
  actionLabel,
  onAction,
  rightSlot,
  className = "",
}) {
  const solidMap = {
    purple: { bg: "#8A4FFF", text: "#FFFFFF", swirl: "#FFFFFF", btnText: "#8A4FFF" },
    green: { bg: "#1FAF5A", text: "#FFFFFF", swirl: "#FFFFFF", btnText: "#1FAF5A" },
    yellow: { bg: "#FFC300", text: "#14171F", swirl: "#14171F", btnText: "#14171F" },
    blue: { bg: "#2D9CDB", text: "#FFFFFF", swirl: "#FFFFFF", btnText: "#2D9CDB" },
  };

  if (solid) {
    const s = solidMap[tone] || solidMap.purple;
    return (
      <div
        style={{ backgroundColor: s.bg, color: s.text }}
        className={`relative overflow-hidden rounded-3xl p-6 sm:p-7 ${className}`}
      >
        <SwirlCorner color={s.swirl} opacity={tone === "yellow" ? 0.12 : 0.22} size={140} />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="max-w-xl">
            {eyebrow && (
              <p className="text-[11px] font-black uppercase tracking-[0.12em] opacity-80 mb-1.5">
                {eyebrow}
              </p>
            )}
            <h2 className="text-xl sm:text-2xl font-black leading-tight">{title}</h2>
            {subtitle && (
              <p className="text-sm opacity-90 mt-1.5 leading-relaxed">{subtitle}</p>
            )}
          </div>
          {actionLabel && onAction ? (
            <button
              onClick={onAction}
              style={{ color: s.btnText }}
              className="inline-flex items-center gap-2 bg-white px-5 py-2.5 rounded-full font-extrabold text-sm hover:scale-[1.02] active:scale-[0.98] transition-transform shrink-0 self-start sm:self-auto"
            >
              {actionLabel}
              <SuxessIcon name="arrow-up-right" size={16} color={s.btnText} />
            </button>
          ) : (
            rightSlot
          )}
        </div>
      </div>
    );
  }

  const t = TONE_MAP[tone] || TONE_MAP.yellow;
  return (
    <div
      style={{ backgroundColor: t.bg }}
      className={`relative overflow-hidden rounded-3xl p-6 ${className}`}
    >
      <SwirlCorner color={t.accent} opacity={0.14} size={136} />
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          {eyebrow && (
            <span
              style={{ backgroundColor: "#FFFFFF", color: "#14171F" }}
              className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-2"
            >
              {eyebrow}
            </span>
          )}
          <h2 className="text-xl sm:text-2xl font-black text-[#14171F] leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-[#454C5E] mt-1 leading-relaxed max-w-xl">
              {subtitle}
            </p>
          )}
        </div>
        {rightSlot}
      </div>
    </div>
  );
}

/**
 * Smooth Cubic-Bezier Sparkline KPI Card matching mobile's AnalyticsWidgets.js
 */
function buildSparkPaths(points = [], width = 140, height = 42) {
  const safe = points.length >= 2 ? points : [1, 2, 1.7, 2.8, 2.4, 3.6];
  const min = Math.min(...safe);
  const max = Math.max(...safe);
  const range = max - min || 1;
  const padY = 6;
  const usableH = height - padY * 2;

  const coords = safe.map((val, idx) => ({
    x: (idx / (safe.length - 1)) * width,
    y: padY + usableH - ((val - min) / range) * usableH,
  }));

  let line = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const ctrlX = ((curr.x + next.x) / 2).toFixed(1);
    line += ` C ${ctrlX} ${curr.y.toFixed(1)}, ${ctrlX} ${next.y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`;
  }
  const area = `${line} L ${width} ${height} L 0 ${height} Z`;
  return { line, area };
}

export function SparklineKpiCard({
  label,
  value,
  badge,
  tone = "green",
  icon = "sparkles",
  points = [1, 2, 1.8, 3, 2.6, 4],
  onClick,
}) {
  const t = TONE_MAP[tone] || TONE_MAP.green;
  const { line, area } = buildSparkPaths(points);
  const gradId = `spark-${tone}-${label.replace(/\s+/g, "")}`;

  return (
    <div
      onClick={onClick}
      style={{ backgroundColor: t.bg }}
      className={`relative overflow-hidden rounded-3xl p-5 transition-transform duration-200 ${
        onClick ? "cursor-pointer hover:-translate-y-0.5 active:scale-[0.99]" : ""
      }`}
    >
      <SwirlCorner color={t.accent} opacity={0.13} size={105} />

      <div className="relative z-10 flex items-center justify-between mb-2">
        <div className="w-9 h-9 rounded-2xl bg-white flex items-center justify-center">
          <SuxessIcon name={icon} size={18} color="#14171F" accentColor={t.accent} />
        </div>
        {badge && (
          <span
            style={{ backgroundColor: t.badgeBg, color: t.badgeText }}
            className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold"
          >
            {badge}
          </span>
        )}
      </div>

      <div className="relative z-10 my-1">
        <svg viewBox="0 0 140 42" className="w-full h-10 overflow-visible">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.accent} stopOpacity="0.24" />
              <stop offset="100%" stopColor={t.accent} stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#${gradId})`} />
          <path
            d={line}
            fill="none"
            stroke={t.accent}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative z-10 mt-1">
        <div className="text-3xl font-black text-[#14171F] leading-none tracking-tight">
          {value}
        </div>
        <div className="text-xs font-bold text-[#7B8398] mt-1.5">{label}</div>
      </div>
    </div>
  );
}

/**
 * User / Tutor / Parent Avatar with real uploaded photo support + fallback initials
 */
export function Avatar({ name = "User", src, size = 44, verified = false, rounded = "full" }) {
  const [failed, setFailed] = useState(false);
  const clean = (name || "U").trim();
  const initials = clean
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const bg = AVATAR_PALETTE[clean.charCodeAt(0) % AVATAR_PALETTE.length];
  const radiusClass = rounded === "2xl" ? "rounded-2xl" : "rounded-full";

  return (
    <div
      style={{ width: size, height: size, backgroundColor: bg }}
      className={`relative shrink-0 ${radiusClass} flex items-center justify-center font-black text-[#14171F] select-none overflow-visible`}
    >
      <div className={`w-full h-full ${radiusClass} overflow-hidden flex items-center justify-center`}>
        {src && !failed ? (
          <img
            src={src}
            alt={clean}
            onError={() => setFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span style={{ fontSize: Math.max(12, Math.round(size * 0.36)) }}>
            {initials}
          </span>
        )}
      </div>

      {verified && (
        <span
          title="Verified"
          className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#1FAF5A] text-white flex items-center justify-center ring-2 ring-white"
        >
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
            <path
              d="M3.5 8.5L6.5 11.5L12.5 5"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </div>
  );
}

/**
 * 1:1 Square Subject Thumbnail Tile
 */
export function SubjectThumb({ subjects = "", size = 52 }) {
  const src = getSubjectCoverUrl(subjects);
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-2xl overflow-hidden bg-[#F6F8FB] shrink-0"
    >
      <img src={src} alt={subjects || "Subject"} className="w-full h-full object-cover" />
    </div>
  );
}

/**
 * Soft Borderless Status Pill matching mobile's Chip
 */
export function StatusPill({ status = "Pending" }) {
  const s = (status || "").toLowerCase();
  let bg = "#FFFBEB";
  let text = "#92400E";

  if (s.includes("verified") || s.includes("matched") || s.includes("completed") || s.includes("paid") || s.includes("confirmed")) {
    bg = "#EFFBF3";
    text = "#15803D";
  } else if (s.includes("accept") || s.includes("premium") || s.includes("assured")) {
    bg = "#F5F2FF";
    text = "#6D28D9";
  } else if (s.includes("payment") || s.includes("online")) {
    bg = "#EFF8FF";
    text = "#0369A1";
  } else if (s.includes("suspend") || s.includes("cancel") || s.includes("disput")) {
    bg = "#FEF2F2";
    text = "#B91C1C";
  } else if (s.includes("not submitted") || s.includes("standard")) {
    bg = "#EEF2F7";
    text = "#454C5E";
  }

  return (
    <span
      style={{ backgroundColor: bg, color: text }}
      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold whitespace-nowrap"
    >
      {status}
    </span>
  );
}

/**
 * Slide-Over Sheet / Drawer for Details & Matching
 */
export function SlideOverDrawer({ open, title, subtitle, onClose, children, footer }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#14171F]/35 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md h-full bg-white flex flex-col shadow-[0_0_50px_rgba(20,23,31,0.12)] animate-slide-in-right">
        <div className="px-6 py-5 flex items-center justify-between bg-[#F6F8FB]">
          <div>
            <h2 className="text-lg font-black text-[#14171F] leading-tight">{title}</h2>
            {subtitle && (
              <p className="text-xs font-bold text-[#7B8398] mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#454C5E] hover:bg-[#EEF2F7] transition-colors"
          >
            <SuxessIcon name="close" size={16} color="#14171F" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">{children}</div>

        {footer && <div className="p-5 bg-[#F6F8FB]">{footer}</div>}
      </div>
    </div>
  );
}
