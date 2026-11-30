import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import SuxessIcon from "../components/ui/SuxessIcon";
import { SwirlCorner } from "../components/ui/AdminPrimitives";
import { useFeedback } from "../context/FeedbackContext";

const SUBJECT_SHOWCASE = [
  {
    key: "math",
    title: "Mathematics",
    tag: "Numeracy, Algebra & Further Maths",
    levels: ["all", "primary", "jss", "sss"],
    badge: "Primary – SSS 3",
    image: "/subjects/math.jpg",
  },
  {
    key: "english",
    title: "English & Languages",
    tag: "Phonics, Essays, Literature & French",
    levels: ["all", "primary", "jss", "sss", "adult"],
    badge: "All Ages",
    image: "/subjects/english.jpg",
  },
  {
    key: "science",
    title: "Core Sciences",
    tag: "Physics, Chemistry, Biology & Basic Science",
    levels: ["all", "jss", "sss"],
    badge: "JSS 1 – SSS 3",
    image: "/subjects/science.jpg",
  },
  {
    key: "coding",
    title: "Coding & Tech Skills",
    tag: "Python, Web Dev, Data & Digital Literacy",
    levels: ["all", "primary", "jss", "sss", "tech", "adult"],
    badge: "Kids, Teens & Adults",
    image: "/subjects/coding.jpg",
  },
  {
    key: "exam",
    title: "Exam Mastery",
    tag: "WAEC, NECO, JAMB UTME & Common Entrance",
    levels: ["all", "primary", "sss"],
    badge: "Intensive Prep",
    image: "/subjects/exam.jpg",
  },
  {
    key: "general",
    title: " Humanities & Business",
    tag: "Economics, Accounting, Government & Arts",
    levels: ["all", "jss", "sss", "adult"],
    badge: "JSS – Adult",
    image: "/subjects/general.jpg",
  },
];

const LEVEL_FILTERS = [
  { key: "all", label: "All Subjects" },
  { key: "primary", label: "Primary & Entrance" },
  { key: "jss", label: "Junior Secondary (JSS)" },
  { key: "sss", label: "Senior & WAEC / JAMB" },
  { key: "tech", label: "Coding & Tech" },
  { key: "adult", label: "Adult Learning" },
];

const PARENT_STEPS = [
  {
    step: "01",
    icon: "requests",
    tone: "#FFFBEB",
    accent: "#FFC300",
    title: "Tell Us About Your Learner",
    desc: "Pick Physical Home Visit or Online Live, select subjects, grade level, learning goals, and your preferred weekly schedule.",
  },
  {
    step: "02",
    icon: "search",
    tone: "#EFFBF3",
    accent: "#1FAF5A",
    title: "Review Ranked Specialist Tutors",
    desc: "Our matching engine filters NIN-verified educators by subject mastery, ratings, and real neighborhood commute radius.",
  },
  {
    step: "03",
    icon: "shield",
    tone: "#EFF8FF",
    accent: "#2D9CDB",
    title: "Double Opt-In & Secure Checkout",
    desc: "Both your family and the selected tutor accept the match before sessions start—with instant digital receipts.",
  },
  {
    step: "04",
    icon: "analytics",
    tone: "#F5F2FF",
    accent: "#8A4FFF",
    title: "Track Every Lesson & Milestone",
    desc: "Chat directly in the app, verify logged teaching hours after each class, and monitor weekly study analytics.",
  },
];

const TUTOR_STEPS = [
  {
    step: "01",
    icon: "shield",
    tone: "#EFFBF3",
    accent: "#1FAF5A",
    title: "1-Minute NIN & Portrait Setup",
    desc: "Create your tutor account, upload a friendly professional headshot, and complete encrypted 11-digit NIN verification.",
  },
  {
    step: "02",
    icon: "tutor",
    tone: "#FFFBEB",
    accent: "#FFC300",
    title: "Set Your Subjects, Area & Mode",
    desc: "Choose Home Visit (with your max travel distance in km), Online Live, or Hybrid—plus your qualifications and guarantor info.",
  },
  {
    step: "03",
    icon: "requests",
    tone: "#EFF8FF",
    accent: "#2D9CDB",
    title: "Accept Nearby or Online Requests",
    desc: "Explore verified family bookings in your specialist subjects or receive direct booking offers from parents.",
  },
  {
    step: "04",
    icon: "wallet",
    tone: "#F5F2FF",
    accent: "#8A4FFF",
    title: "Log Lessons & Receive Direct Payouts",
    desc: "Record session hours and notes in seconds, build 5-star parent reviews, and get paid straight to your bank account.",
  },
];

const FAQ_ITEMS = [
  {
    q: "How does Suxess verify tutors before they come to my home?",
    a: "Every Suxess educator must submit an encrypted 11-digit National Identification Number (NIN), verified phone and email credentials, academic qualifications, a real portrait photo, and guarantor details before they can appear in the parent directory or accept bookings.",
  },
  {
    q: "Can we book either Physical Home Visits or Online Live sessions?",
    a: "Yes. When creating a request, you choose Physical Home Visit (matched using commute-aware neighborhood distance) or Online Live 1-on-1 sessions from anywhere.",
  },
  {
    q: "Which grades, curricula, and exams do Suxess tutors cover?",
    a: "We cover Nursery & Primary foundations, Common Entrance, JSS 1–3, SSS 1–3, WAEC, NECO, JAMB UTME, IGCSE, coding & digital literacy (Python, Web, Data), and adult numeracy/literacy.",
  },
  {
    q: "What happens if my child doesn't click with the matched tutor?",
    a: "Every booking paid through the Suxess platform is protected by our Tutor Replacement Guarantee. Message our team from the app and we will arrange a vetted replacement tutor at no extra matching fee.",
  },
  {
    q: "How are payments handled? Does Suxess support Apple Pay, cards, and transfers?",
    a: "Payments are processed securely through PCI-DSS licensed gateways (Paystack & Flutterwave), supporting Nigerian debit cards, instant bank transfers, USSD, and Apple Pay on iOS—with automated split settlement so tutors are paid reliably.",
  },
  {
    q: "I'm an experienced teacher or STEM graduate—how do I join as a tutor?",
    a: "Switch the signup toggle to 'I'm a Tutor' on this page to get priority onboarding access, or download the Suxess app on iOS/Android, select 'I'm a Tutor', and complete your NIN & subject profile.",
  },
];

const LEGAL_DOCS = {
  privacy: {
    eyebrow: "NDPA & APP STORE COMPLIANT",
    title: "Suxess Privacy Policy",
    sections: [
      {
        h: "1. Information We Collect",
        p: "Suxess collects your full name, email address, phone number, profile portrait, National Identification Number (NIN) strictly for identity and child-safety verification, and lesson location coordinates when physical home tutoring is requested.",
      },
      {
        h: "2. Encryption & Contact Masking",
        p: "Sensitive identity numbers (including your 11-digit NIN) are encrypted at rest using industry-standard Fernet symmetric encryption. Parent home addresses and phone numbers remain private until a verified tutor match is mutually accepted.",
      },
      {
        h: "3. Licensed Payment & KYC Partners",
        p: "Card, bank transfer, and Apple Pay transactions are processed by licensed PCI-DSS Level 1 gateways (Paystack & Flutterwave). Suxess never stores debit or credit card numbers. Identity checks are processed via licensed verification partners (Dojah).",
      },
      {
        h: "4. Account & Data Deletion Rights",
        p: "Users may permanently delete their account and anonymize personal data at any time directly inside the Suxess mobile app (Profile → Delete My Account) or by contacting support@suxessedu.com.",
      },
    ],
  },
  terms: {
    eyebrow: "PLATFORM AGREEMENT",
    title: "Suxess Terms of Service",
    sections: [
      {
        h: "1. Marketplace Role & Safety Standards",
        p: "Suxess operates a vetted educational marketplace connecting parents and adult learners with identity-verified tutors for physical home visits and live online instruction. All users agree to uphold strict child-safety and professional conduct standards.",
      },
      {
        h: "2. Platform Bookings & Replacement Guarantee",
        p: "Bookings completed through official Suxess payment channels qualify for ongoing session tracking, dispute support, and our free Tutor Replacement Guarantee. Off-platform cash arrangements void all platform protections and may result in account suspension.",
      },
      {
        h: "3. Lesson Logging & Mutual Confirmation",
        p: "Tutors log completed session dates, hours, and topic summaries in the app. Parents review and confirm or flag logged sessions to maintain an accurate record of teaching hours.",
      },
      {
        h: "4. Credential Integrity",
        p: "Submitting falsified identity records, academic credentials, or guarantor details results in immediate permanent removal from the Suxess network.",
      },
    ],
  },
};

/**
 * Interactive Live Suxess Mobile App Preview (Parent View vs Tutor View)
 * Built in real crisp vector + portrait UI matching the actual React Native app 1:1.
 */
function InteractivePhonePreview({ activeRole, onChangeRole }) {
  const isParent = activeRole === "parent";

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      {/* Role Switch Pill Above Phone */}
      <div className="flex items-center justify-center mb-4">
        <div className="inline-flex items-center bg-[#F6F8FB] p-1 rounded-full">
          <button
            type="button"
            onClick={() => onChangeRole("parent")}
            className={`px-4 py-1.5 rounded-full text-xs font-black transition-all ${
              isParent
                ? "bg-[#FFC300] text-[#14171F]"
                : "text-[#7B8398] hover:text-[#14171F]"
            }`}
          >
            Parent App View
          </button>
          <button
            type="button"
            onClick={() => onChangeRole("teacher")}
            className={`px-4 py-1.5 rounded-full text-xs font-black transition-all ${
              !isParent
                ? "bg-[#1FAF5A] text-white"
                : "text-[#7B8398] hover:text-[#14171F]"
            }`}
          >
            Tutor App View
          </button>
        </div>
      </div>

      {/* Floating Ambient Trust Pill (Top-Left) */}
      <div className="hidden sm:flex items-center gap-2.5 bg-white rounded-2xl px-3.5 py-2.5 shadow-[0_14px_34px_rgba(20,23,31,0.10)] absolute -left-10 top-24 z-20 animate-float-slow">
        <div className="w-8 h-8 rounded-xl bg-[#EFFBF3] flex items-center justify-center">
          <SuxessIcon name="shield" size={17} color="#14171F" accentColor="#1FAF5A" />
        </div>
        <div>
          <p className="text-[11px] font-black text-[#14171F] leading-none">
            11-Digit NIN Vetted
          </p>
          <p className="text-[10px] font-bold text-[#1FAF5A] mt-0.5">
            Identity Verified ✓
          </p>
        </div>
      </div>

      {/* Floating Session Pill (Bottom-Right) */}
      <div className="hidden sm:flex items-center gap-2.5 bg-white rounded-2xl px-3.5 py-2.5 shadow-[0_14px_34px_rgba(20,23,31,0.10)] absolute -right-8 bottom-24 z-20 animate-float-slow">
        <div className="w-8 h-8 rounded-xl bg-[#FFFBEB] flex items-center justify-center">
          <SuxessIcon name="star" size={17} color="#14171F" accentColor="#FFC300" />
        </div>
        <div>
          <p className="text-[11px] font-black text-[#14171F] leading-none">
            {isParent ? "4.9★ Avg Tutor Rating" : "Instant Split Payouts"}
          </p>
          <p className="text-[10px] font-bold text-[#7B8398] mt-0.5">
            {isParent ? "Parent-confirmed hours" : "Direct to your bank"}
          </p>
        </div>
      </div>

      {/* Phone Hardware Frame */}
      <div className="bg-[#14171F] rounded-[44px] p-3 shadow-[0_28px_70px_rgba(20,23,31,0.18)]">
        <div className="bg-white rounded-[34px] overflow-hidden relative">
          {/* Ambient Top Wash inside Phone */}
          <div
            className="pointer-events-none absolute top-0 inset-x-0 h-36"
            style={{
              background: isParent
                ? "radial-gradient(80% 100% at 25% 0%, rgba(255,195,0,0.22) 0%, rgba(255,255,255,0) 100%)"
                : "radial-gradient(80% 100% at 25% 0%, rgba(45,156,219,0.20) 0%, rgba(255,255,255,0) 100%)",
            }}
          />

          <div className="relative z-10 p-4 space-y-3.5">
            {/* App Top Bar: Avatar + Brand Left, Conjoined Notification + Article Pill Right */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <img
                  src={
                    isParent
                      ? "/images/landing/parent-1.jpg"
                      : "/images/landing/tutor-2.jpg"
                  }
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-sm font-black text-[#14171F]">Suxess</span>
              </div>

              <div className="flex items-center gap-1 bg-[#F6F8FB] p-1 rounded-full">
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center relative">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1FAF5A] absolute top-1.5 right-1.5" />
                  <SuxessIcon name="logs" size={13} color="#14171F" accentColor="#FFC300" />
                </span>
                <span className="w-7 h-7 rounded-full flex items-center justify-center">
                  <SuxessIcon name="article" size={13} color="#14171F" accentColor="#FFC300" />
                </span>
              </div>
            </div>

            {/* Greeting */}
            <div>
              <p className="text-lg font-bold text-[#7B8398] leading-tight">
                Hi,{" "}
                <span className="font-black text-[#14171F]">
                  {isParent ? "Amaka" : "Mr. Tunde"}
                </span>
              </p>
              <p className="text-[11px] font-semibold text-[#454C5E]">
                {isParent
                  ? "Your verified tutor marketplace, always here."
                  : "Your verified teaching workspace, always ready."}
              </p>
            </div>

            {isParent ? (
              <>
                {/* Featured Tutors Strip */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-black text-[#14171F]">
                      Featured Tutors
                    </span>
                    <span className="text-[10px] font-extrabold text-[#1FAF5A]">
                      See All
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    {[
                      { name: "Chidinma", img: "/images/landing/tutor-1.jpg" },
                      { name: "Tunde", img: "/images/landing/tutor-2.jpg" },
                      { name: "Zainab", img: "/images/landing/tutor-3.jpg" },
                    ].map((t) => (
                      <div key={t.name} className="flex flex-col items-center">
                        <div className="relative">
                          <img
                            src={t.img}
                            alt={t.name}
                            className="w-11 h-11 rounded-full object-cover"
                          />
                          <span className="w-3.5 h-3.5 rounded-full bg-[#1FAF5A] text-white text-[8px] flex items-center justify-center absolute -bottom-0.5 -right-0.5 ring-2 ring-white">
                            ✓
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-[#14171F] mt-1">
                          {t.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2 Mini Sparkline KPI Cards */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-[#EFFBF3] rounded-2xl p-3 relative overflow-hidden">
                    <SwirlCorner color="#1FAF5A" opacity={0.14} size={74} />
                    <span className="inline-block px-2 py-0.5 rounded-full bg-white text-[9px] font-extrabold text-[#15803D]">
                      Verified
                    </span>
                    <svg viewBox="0 0 100 28" className="w-full h-6 my-1">
                      <path
                        d="M0 22 C20 18, 35 24, 55 12 C72 4, 85 10, 100 3"
                        fill="none"
                        stroke="#1FAF5A"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </svg>
                    <p className="text-base font-black text-[#14171F] leading-none">
                      24.5h
                    </p>
                    <p className="text-[10px] font-bold text-[#7B8398] mt-0.5">
                      Study Hours
                    </p>
                  </div>

                  <div className="bg-[#FFFBEB] rounded-2xl p-3 relative overflow-hidden">
                    <SwirlCorner color="#E0A800" opacity={0.14} size={74} />
                    <span className="inline-block px-2 py-0.5 rounded-full bg-white text-[9px] font-extrabold text-[#92400E]">
                      Live Match
                    </span>
                    <svg viewBox="0 0 100 28" className="w-full h-6 my-1">
                      <path
                        d="M0 20 C25 14, 45 18, 68 8 C82 4, 90 6, 100 2"
                        fill="none"
                        stroke="#E0A800"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </svg>
                    <p className="text-base font-black text-[#14171F] leading-none">
                      2 Tutors
                    </p>
                    <p className="text-[10px] font-bold text-[#7B8398] mt-0.5">
                      Maths & Coding
                    </p>
                  </div>
                </div>

                {/* Split Tutor Card (Deen Connect Pattern) */}
                <div className="bg-[#F6F8FB] rounded-2xl p-3 flex items-center justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-black text-[#14171F] truncate">
                      Chidinma Okafor
                    </p>
                    <p className="text-[10px] font-semibold text-[#7B8398] line-clamp-2 mt-0.5">
                      B.Sc. Mathematics • 6 yrs WAEC & Further Maths specialist
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="px-2.5 py-1 rounded-full bg-[#1FAF5A] text-white text-[10px] font-extrabold">
                        Book Now
                      </span>
                      <span className="text-[10px] font-black text-[#14171F]">
                        ★ 5.0
                      </span>
                    </div>
                  </div>
                  <img
                    src="/images/landing/tutor-1.jpg"
                    alt="Chidinma"
                    className="w-16 h-18 rounded-2xl object-cover shrink-0"
                  />
                </div>
              </>
            ) : (
              <>
                {/* Tutor Hero Card */}
                <div className="bg-[#EFF8FF] rounded-2xl p-3.5 relative overflow-hidden">
                  <SwirlCorner color="#2D9CDB" opacity={0.16} size={82} />
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white text-[9px] font-extrabold text-[#0369A1] mb-1">
                    Educator Hub
                  </span>
                  <p className="text-xs font-black text-[#14171F]">
                    5 Open Student Requests Nearby
                  </p>
                  <p className="text-[10px] font-semibold text-[#454C5E] mt-0.5">
                    Lekki • Online Live • Mathematics & Physics
                  </p>
                </div>

                {/* 2x 1:1 Square Subject Request Cards */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-black text-[#14171F]">
                      Explore Requests
                    </span>
                    <span className="text-[10px] font-extrabold text-[#1FAF5A]">
                      2-Col Grid
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      {
                        subj: "Further Maths",
                        meta: "SSS 2 • Home Visit",
                        badge: "98% Match",
                        img: "/subjects/math.jpg",
                      },
                      {
                        subj: "Python & Web",
                        meta: "JSS 3 • Online",
                        badge: "Online",
                        img: "/subjects/coding.jpg",
                      },
                    ].map((card) => (
                      <div
                        key={card.subj}
                        className="relative aspect-[0.94] rounded-2xl overflow-hidden p-2.5 flex flex-col justify-between"
                      >
                        <img
                          src={card.img}
                          alt={card.subj}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.18) 48%, rgba(255,255,255,0.96) 100%)",
                          }}
                        />
                        <span className="relative z-10 self-start px-2 py-0.5 rounded-full bg-[#1FAF5A] text-white text-[9px] font-extrabold">
                          {card.badge}
                        </span>
                        <div className="relative z-10">
                          <p className="text-[11px] font-black text-[#14171F] leading-tight">
                            {card.subj}
                          </p>
                          <p className="text-[9px] font-bold text-[#454C5E]">
                            {card.meta}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tutor KPI Strip */}
                <div className="bg-[#EFFBF3] rounded-2xl p-3 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-extrabold text-[#15803D] uppercase">
                      Confirmed Hours
                    </p>
                    <p className="text-sm font-black text-[#14171F]">
                      48.0 hrs taught • ★ 5.0
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white text-[10px] font-black text-[#14171F]">
                    Verified
                  </span>
                </div>
              </>
            )}

            {/* Floating Capsule Bottom Tab Bar */}
            <div className="pt-1">
              <div className="bg-[#F6F8FB] rounded-full px-3 py-2 flex items-center justify-around">
                {[
                  { icon: "dashboard", label: "Home", active: true },
                  {
                    icon: isParent ? "tutor" : "search",
                    label: isParent ? "Tutors" : "Explore",
                    active: false,
                  },
                  { icon: "calendar", label: "Bookings", active: false },
                  { icon: "parent", label: "Profile", active: false },
                ].map((tab) => (
                  <div key={tab.label} className="flex flex-col items-center">
                    <SuxessIcon
                      name={tab.icon}
                      size={15}
                      color={tab.active ? "#1FAF5A" : "#7B8398"}
                      accentColor={tab.active ? "#FFC300" : "#CBD5E1"}
                    />
                    <span
                      className={`text-[9px] mt-0.5 ${
                        tab.active
                          ? "font-black text-[#1FAF5A]"
                          : "font-bold text-[#7B8398]"
                      }`}
                    >
                      {tab.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const LandingPage = () => {
  const { showToast } = useFeedback();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [previewRole, setPreviewRole] = useState("parent");
  const [journeyTab, setJourneyTab] = useState("parent");
  const [subjectLevel, setSubjectLevel] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);
  const [legalModalKey, setLegalModalKey] = useState(null);

  // Dual-role waitlist state (shared cleanly across Hero & Bottom CTA)
  const [waitlistRole, setWaitlistRole] = useState("parent");
  const [heroEmail, setHeroEmail] = useState("");
  const [bottomEmail, setBottomEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [joinedMessage, setJoinedMessage] = useState("");

  useEffect(() => {
    document.title = "Suxess — Verified Home & Online Tutors Across Nigeria";
  }, []);

  const submitWaitlist = async (emailValue, clearFn) => {
    const clean = (emailValue || "").trim();
    if (!clean) return;
    setSubmitting(true);
    try {
      const res = await api.post("/common/waitlist", {
        email: clean,
        role: waitlistRole,
      });
      const msg =
        res.data?.message ||
        "You're on the priority list! Check your inbox for confirmation.";
      setJoinedMessage(msg);
      clearFn("");
      showToast({
        title:
          waitlistRole === "teacher"
            ? "Tutor Priority Spot Saved!"
            : "Family Early Access Saved!",
        message: msg,
        type: "success",
      });
    } catch (err) {
      const errMsg =
        err.response?.data?.message ||
        "Could not submit right now. Please verify your email address.";
      showToast({
        title: "Check Your Email",
        message: errMsg,
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const jumpToWaitlistAs = (role) => {
    setWaitlistRole(role);
    setMobileMenuOpen(false);
    const el = document.getElementById("waitlist");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const filteredSubjects = SUBJECT_SHOWCASE.filter((item) =>
    item.levels.includes(subjectLevel)
  );

  const activeSteps = journeyTab === "parent" ? PARENT_STEPS : TUTOR_STEPS;
  const activeLegalDoc = legalModalKey ? LEGAL_DOCS[legalModalKey] : null;

  return (
    <div className="min-h-screen bg-white text-[#14171F] font-sans overflow-x-clip relative">
      {/* Top Ambient Brand Glow Wash (Matches Mobile AmbientGlowBackdrop) */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-[540px] z-0"
        style={{
          background:
            "radial-gradient(65% 85% at 20% 0%, rgba(255,195,0,0.15) 0%, rgba(31,175,90,0.08) 48%, rgba(255,255,255,0) 100%)",
        }}
      />

      {/* Sticky Floating Capsule Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md">
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src="/logo.jpeg"
              alt="Suxess"
              className="w-10 h-10 rounded-2xl object-cover bg-[#F6F8FB]"
            />
            <span className="text-xl font-black tracking-tight text-[#14171F]">
              Suxess
            </span>
          </a>

          {/* Desktop Capsule Links */}
          <div className="hidden lg:flex items-center gap-1 bg-[#F6F8FB] p-1.5 rounded-full">
            {[
              { href: "#subjects", label: "Subjects" },
              { href: "#how-it-works", label: "How It Works" },
              { href: "#safety", label: "Safety & Assured" },
              { href: "#for-tutors", label: "For Tutors" },
              { href: "#faq", label: "FAQ" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full text-xs font-extrabold text-[#454C5E] hover:bg-white hover:text-[#14171F] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => jumpToWaitlistAs("teacher")}
              className="px-4 py-2.5 rounded-full bg-[#F6F8FB] hover:bg-[#EFFBF3] text-xs font-extrabold text-[#14171F] transition-colors"
            >
              Become a Tutor
            </button>
            <button
              type="button"
              onClick={() => jumpToWaitlistAs("parent")}
              className="px-5 py-2.5 rounded-full bg-[#FFC300] hover:bg-[#E0A800] text-xs font-black text-[#14171F] transition-transform active:scale-[0.98]"
            >
              Find a Tutor
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden w-10 h-10 rounded-full bg-[#F6F8FB] flex items-center justify-center"
            aria-label="Toggle Menu"
          >
            <SuxessIcon
              name={mobileMenuOpen ? "close" : "menu"}
              size={18}
              color="#14171F"
            />
          </button>
        </nav>

        {/* Mobile Dropdown Sheet */}
        {mobileMenuOpen && (
          <div className="lg:hidden px-5 pb-5 bg-white animate-fade-up">
            <div className="bg-[#F6F8FB] rounded-3xl p-4 space-y-2">
              {[
                { href: "#subjects", label: "Subjects & Levels" },
                { href: "#how-it-works", label: "How It Works" },
                { href: "#safety", label: "Safety & Suxess Assured" },
                { href: "#for-tutors", label: "Teach With Suxess" },
                { href: "#faq", label: "Frequently Asked Questions" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-2xl text-sm font-extrabold text-[#14171F] hover:bg-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => jumpToWaitlistAs("teacher")}
                  className="py-3 rounded-full bg-white text-xs font-black text-[#14171F]"
                >
                  Join as Tutor
                </button>
                <button
                  type="button"
                  onClick={() => jumpToWaitlistAs("parent")}
                  className="py-3 rounded-full bg-[#FFC300] text-xs font-black text-[#14171F]"
                >
                  Find a Tutor
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-16 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Copy & Instant Role-Aware Signup */}
          <div className="lg:col-span-7 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFFBF3] mb-5">
              <SuxessIcon name="shield" size={16} color="#14171F" accentColor="#1FAF5A" />
              <span className="text-xs font-extrabold text-[#15803D]">
                NIN-Verified Home & Online Live Tutors Across Nigeria
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black text-[#14171F] leading-[1.08] tracking-tight">
              Verified specialist tutors,{" "}
              <span className="text-[#1FAF5A]">at home</span> or{" "}
              <span className="underline decoration-[#FFC300] decoration-[6px] underline-offset-4">
                live online.
              </span>
            </h1>

            <p className="text-base sm:text-lg font-semibold text-[#454C5E] mt-5 max-w-xl leading-relaxed">
              Suxess connects your child with identity-vetted, subject-tested educators tailored to their grade, exam goals, and neighborhood—with every lesson hour logged and verified inside one modern app.
            </p>

            {/* Inline Role-Aware Early Access Box */}
            <div className="mt-7 max-w-xl bg-[#F6F8FB] rounded-3xl p-3 sm:p-4">
              <div className="flex items-center gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => setWaitlistRole("parent")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors ${
                    waitlistRole === "parent"
                      ? "bg-[#FFC300] text-[#14171F]"
                      : "bg-white text-[#454C5E]"
                  }`}
                >
                  <SuxessIcon name="parent" size={14} color="#14171F" accentColor="#FFFFFF" />
                  I Need a Tutor
                </button>
                <button
                  type="button"
                  onClick={() => setWaitlistRole("teacher")}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors ${
                    waitlistRole === "teacher"
                      ? "bg-[#1FAF5A] text-white"
                      : "bg-white text-[#454C5E]"
                  }`}
                >
                  <SuxessIcon
                    name="tutor"
                    size={14}
                    color={waitlistRole === "teacher" ? "#FFFFFF" : "#14171F"}
                    accentColor="#FFC300"
                  />
                  I'm a Tutor
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitWaitlist(heroEmail, setHeroEmail);
                }}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  value={heroEmail}
                  onChange={(e) => setHeroEmail(e.target.value)}
                  placeholder={
                    waitlistRole === "parent"
                      ? "Enter parent email for early app access..."
                      : "Enter tutor email to enlist early..."
                  }
                  className="flex-1 h-13 px-5 rounded-full bg-white text-sm font-bold text-[#14171F] placeholder:text-[#9CA3AF] outline-none focus:bg-[#FFFBEB] transition-colors"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-13 px-7 rounded-full bg-[#14171F] hover:bg-[#242938] text-white text-sm font-black whitespace-nowrap transition-transform active:scale-[0.98] disabled:opacity-60"
                >
                  {submitting
                    ? "Saving..."
                    : waitlistRole === "parent"
                    ? "Get Early Access"
                    : "Apply to Teach"}
                </button>
              </form>

              {joinedMessage && (
                <p className="text-xs font-extrabold text-[#15803D] mt-2.5 px-2">
                  ✓ {joinedMessage}
                </p>
              )}
            </div>

            {/* Real Human Portrait Trust Row + Key Facts */}
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {[
                    "/images/landing/parent-1.jpg",
                    "/images/landing/tutor-1.jpg",
                    "/images/landing/tutor-2.jpg",
                    "/images/landing/tutor-3.jpg",
                  ].map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt={`Suxess member ${idx + 1}`}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-white"
                    />
                  ))}
                </div>
                <div>
                  <p className="text-xs font-black text-[#14171F]">
                    Built for Nigerian Families & Educators
                  </p>
                  <p className="text-xs font-semibold text-[#7B8398]">
                    Primary • JSS • SSS • WAEC / JAMB • Coding
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Suxess Phone Preview */}
          <div className="lg:col-span-5 animate-scale-in">
            <InteractivePhonePreview
              activeRole={previewRole}
              onChangeRole={setPreviewRole}
            />
          </div>
        </div>
      </section>

      {/* ================= TRUST METRICS PILL BAR ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              tone: "#EFFBF3",
              accent: "#1FAF5A",
              icon: "shield",
              value: "100% NIN Vetted",
              label: "Encrypted ID + Guarantor checks",
            },
            {
              tone: "#FFFBEB",
              accent: "#E0A800",
              icon: "location",
              value: "Home & Online",
              label: "Commute-matched or live virtual",
            },
            {
              tone: "#EFF8FF",
              accent: "#2D9CDB",
              icon: "lesson",
              value: "60+ Subjects",
              label: "Nursery to WAEC, JAMB & Python",
            },
            {
              tone: "#F5F2FF",
              accent: "#8A4FFF",
              icon: "check",
              value: "Free Replacement",
              label: "Guaranteed right-fit educator",
            },
          ].map((stat) => (
            <div
              key={stat.value}
              style={{ backgroundColor: stat.tone }}
              className="relative overflow-hidden rounded-3xl p-5"
            >
              <SwirlCorner color={stat.accent} opacity={0.13} size={96} />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center mb-3">
                  <SuxessIcon
                    name={stat.icon}
                    size={20}
                    color="#14171F"
                    accentColor={stat.accent}
                  />
                </div>
                <p className="text-xl sm:text-2xl font-black text-[#14171F] leading-tight">
                  {stat.value}
                </p>
                <p className="text-xs font-bold text-[#454C5E] mt-1">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 1:1 SQUARE SUBJECT COVER GRID ================= */}
      <section id="subjects" className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFFBEB] text-[#92400E] text-[11px] font-extrabold uppercase tracking-wider mb-2">
              Curriculum Coverage
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#14171F] tracking-tight">
              Specialist Tutors for Every Subject
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#7B8398] mt-1.5 max-w-xl">
              From foundational reading and primary numeracy to Senior Secondary sciences, exam prep, and modern software skills.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {LEVEL_FILTERS.map((lf) => {
              const active = subjectLevel === lf.key;
              return (
                <button
                  key={lf.key}
                  type="button"
                  onClick={() => setSubjectLevel(lf.key)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap transition-colors ${
                    active
                      ? "bg-[#FFC300] text-[#14171F]"
                      : "bg-[#F6F8FB] text-[#454C5E] hover:bg-[#EEF2F7]"
                  }`}
                >
                  {lf.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1:1 Square Editorial Subject Cards (Exact Mobile Pattern) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {filteredSubjects.map((subj) => (
            <div
              key={subj.key}
              onClick={() => jumpToWaitlistAs("parent")}
              className="group relative aspect-[0.92] rounded-3xl overflow-hidden bg-[#F6F8FB] p-4 flex flex-col justify-between cursor-pointer transition-transform duration-300 hover:-translate-y-1"
            >
              <img
                src={subj.image}
                alt={subj.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.18) 46%, rgba(255,255,255,0.94) 82%, rgba(255,255,255,0.98) 100%)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-white/95 text-[10px] font-extrabold text-[#14171F]">
                  {subj.badge}
                </span>
                <span className="w-7 h-7 rounded-full bg-white/95 flex items-center justify-center">
                  <SuxessIcon name="arrow-up-right" size={13} color="#14171F" />
                </span>
              </div>

              <div className="relative z-10">
                <h3 className="text-base font-black text-[#14171F] leading-snug">
                  {subj.title}
                </h3>
                <p className="text-xs font-semibold text-[#454C5E] mt-0.5 line-clamp-2">
                  {subj.tag}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= HYBRID HOME + ONLINE SHOWCASE WITH CLEAN 3D SCENE ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="bg-[#F6F8FB] rounded-[36px] p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 items-center relative overflow-hidden">
          <SwirlCorner color="#FFC300" opacity={0.14} size={180} />

          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-4 sm:p-6">
              <img
                src="/images/landing/hero-scene.jpg"
                alt="One-on-one Suxess tutoring session"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6 relative z-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#14171F] text-[11px] font-extrabold uppercase tracking-wider">
              Flexible Delivery Modes
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#14171F] leading-tight">
              In your living room or live on screen—you choose.
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#454C5E] leading-relaxed">
              Every child learns differently. Suxess lets families choose dedicated in-person home visits, interactive online sessions, or both—backed by structured lesson logs.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-3xl p-5">
                <div className="w-10 h-10 rounded-2xl bg-[#FFFBEB] flex items-center justify-center mb-3">
                  <SuxessIcon name="location" size={20} color="#14171F" accentColor="#FFC300" />
                </div>
                <h3 className="text-base font-black text-[#14171F]">
                  Physical Home Visit
                </h3>
                <p className="text-xs font-semibold text-[#454C5E] mt-1.5 leading-relaxed">
                  Commute-matched educators who live within an easy radius of your neighborhood arrive on schedule for focused 1-on-1 table study.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-5">
                <div className="w-10 h-10 rounded-2xl bg-[#EFF8FF] flex items-center justify-center mb-3">
                  <SuxessIcon name="online" size={20} color="#14171F" accentColor="#2D9CDB" />
                </div>
                <h3 className="text-base font-black text-[#14171F]">
                  Online Live 1-on-1
                </h3>
                <p className="text-xs font-semibold text-[#454C5E] mt-1.5 leading-relaxed">
                  Connect with top subject specialists anywhere for coding, exam drills, languages, or evening homework support without traffic delays.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW SUXESS WORKS (PARENTS VS TUTORS TABS) ================= */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#EFFBF3] text-[#15803D] text-[11px] font-extrabold uppercase tracking-wider mb-2">
              Simple 4-Step Flow
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#14171F] tracking-tight">
              How Suxess Works
            </h2>
          </div>

          <div className="inline-flex bg-[#F6F8FB] p-1.5 rounded-full self-start">
            <button
              type="button"
              onClick={() => setJourneyTab("parent")}
              className={`px-5 py-2 rounded-full text-xs font-black transition-all ${
                journeyTab === "parent"
                  ? "bg-[#FFC300] text-[#14171F]"
                  : "text-[#454C5E] hover:text-[#14171F]"
              }`}
            >
              For Parents & Students
            </button>
            <button
              type="button"
              onClick={() => setJourneyTab("teacher")}
              className={`px-5 py-2 rounded-full text-xs font-black transition-all ${
                journeyTab === "teacher"
                  ? "bg-[#1FAF5A] text-white"
                  : "text-[#454C5E] hover:text-[#14171F]"
              }`}
            >
              For Tutors & Educators
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeSteps.map((item) => (
            <div
              key={item.step + item.title}
              style={{ backgroundColor: item.tone }}
              className="relative overflow-hidden rounded-3xl p-6 flex flex-col justify-between"
            >
              <SwirlCorner color={item.accent} opacity={0.14} size={110} />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center">
                    <SuxessIcon
                      name={item.icon}
                      size={21}
                      color="#14171F"
                      accentColor={item.accent}
                    />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white text-xs font-black text-[#14171F]">
                    Step {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-black text-[#14171F] leading-snug mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#454C5E] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SAFETY & SUXESS ASSURED BENTO GRID ================= */}
      <section id="safety" className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-[#F5F2FF] text-[#6D28D9] text-[11px] font-extrabold uppercase tracking-wider mb-2">
            Trust & Child Safety Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#14171F] tracking-tight">
            Designed Around Family Peace of Mind
          </h2>
          <p className="text-sm sm:text-base font-semibold text-[#7B8398] mt-2">
            No anonymous profiles, no unverified home visits, and no untracked cash guesswork.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          {/* Card 1 */}
          <div className="lg:col-span-4 bg-[#EFFBF3] rounded-3xl p-7 relative overflow-hidden">
            <SwirlCorner color="#1FAF5A" opacity={0.14} size={130} />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-4">
                <SuxessIcon name="shield" size={24} color="#14171F" accentColor="#1FAF5A" />
              </div>
              <h3 className="text-xl font-black text-[#14171F] mb-2">
                Encrypted NIN & Guarantor Checks
              </h3>
              <p className="text-sm font-semibold text-[#454C5E] leading-relaxed">
                Both parents and tutors verify their 11-digit NIN. Educators additionally submit academic credentials, portrait photos, and traceable guarantor contacts before approval.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="lg:col-span-4 bg-[#FFFBEB] rounded-3xl p-7 relative overflow-hidden">
            <SwirlCorner color="#E0A800" opacity={0.14} size={130} />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-4">
                <SuxessIcon name="calendar" size={24} color="#14171F" accentColor="#FFC300" />
              </div>
              <h3 className="text-xl font-black text-[#14171F] mb-2">
                Verified Lesson Logs & Chat
              </h3>
              <p className="text-sm font-semibold text-[#454C5E] leading-relaxed">
                Every session's hours and topics are logged by your tutor and confirmed by you in-app—powering live weekly study charts and transparent records.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="lg:col-span-4 bg-[#EFF8FF] rounded-3xl p-7 relative overflow-hidden">
            <SwirlCorner color="#2D9CDB" opacity={0.14} size={130} />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-4">
                <SuxessIcon name="wallet" size={24} color="#14171F" accentColor="#2D9CDB" />
              </div>
              <h3 className="text-xl font-black text-[#14171F] mb-2">
                Instant Split Payments
              </h3>
              <p className="text-sm font-semibold text-[#454C5E] leading-relaxed">
                Pay seamlessly via Card, Bank Transfer, USSD, or Apple Pay. Automated split routing settles tutors fairly without awkward doorstep fee negotiations.
              </p>
            </div>
          </div>

          {/* Card 4: Signature Solid Purple "Suxess Assured" Box (Exact Mobile Signature Card) */}
          <div className="lg:col-span-12 bg-[#8A4FFF] text-white rounded-[32px] p-7 sm:p-9 relative overflow-hidden">
            <SwirlCorner color="#FFFFFF" opacity={0.22} size={170} />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white text-[11px] font-black uppercase tracking-[0.14em] mb-3">
                  SUXESS ASSURED™
                </span>
                <h3 className="text-2xl sm:text-3xl font-black leading-tight">
                  Priority Tutor Vetting, 1-on-1 Academic Advisor & Instant Free Replacement
                </h3>
                <p className="text-sm sm:text-base font-semibold text-white/90 mt-2 leading-relaxed">
                  Want extra hands-on guidance? Suxess Assured pairs your family with a dedicated academic advisor who curates top-rated educators and guarantees a free tutor swap anytime your child's needs evolve.
                </p>
              </div>
              <button
                type="button"
                onClick={() => jumpToWaitlistAs("parent")}
                className="inline-flex items-center gap-2.5 bg-white text-[#8A4FFF] px-6 py-3.5 rounded-full text-sm font-black hover:scale-[1.02] active:scale-[0.98] transition-transform self-start lg:self-auto shrink-0"
              >
                Request Assured Access
                <SuxessIcon name="arrow-up-right" size={17} color="#8A4FFF" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOR TUTORS SPOTLIGHT (CLEAN 3D EDUCATOR HUB) ================= */}
      <section id="for-tutors" className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="bg-[#EFFBF3] rounded-[36px] p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 items-center relative overflow-hidden">
          <SwirlCorner color="#1FAF5A" opacity={0.14} size={180} />

          <div className="lg:col-span-7 space-y-5 relative z-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#15803D] text-[11px] font-extrabold uppercase tracking-wider">
              For Qualified Educators & Subject Specialists
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#14171F] leading-tight">
              Turn your subject mastery into steady, respected income.
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#454C5E] leading-relaxed max-w-xl">
              Whether you're a seasoned school teacher, first-class graduate, exam-prep coach, or software engineer, Suxess gives you a verified public profile card so serious families book you directly.
            </p>

            <div className="grid sm:grid-cols-3 gap-3 pt-1">
              {[
                {
                  title: "Set Your Radius",
                  desc: "Pick exact neighborhoods you cover or teach 100% online.",
                },
                {
                  title: "Verified Badge",
                  desc: "Stand out in the Parents directory with ratings & portrait card.",
                },
                {
                  title: "Direct Bank Split",
                  desc: "No chasing parents for monthly fees—get paid cleanly.",
                },
              ].map((perk) => (
                <div key={perk.title} className="bg-white rounded-2xl p-4">
                  <p className="text-sm font-black text-[#14171F]">{perk.title}</p>
                  <p className="text-xs font-semibold text-[#454C5E] mt-1 leading-relaxed">
                    {perk.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => jumpToWaitlistAs("teacher")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1FAF5A] hover:bg-[#158844] text-white text-sm font-black transition-transform active:scale-[0.98]"
              >
                Enlist as a Verified Tutor
                <SuxessIcon name="arrow-up-right" size={17} color="#FFFFFF" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative z-10">
            <div className="bg-white rounded-3xl p-4">
              <img
                src="/images/landing/educator-hub.jpg"
                alt="Suxess Verified STEM Educator"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= FREQUENTLY ASKED QUESTIONS ================= */}
      <section id="faq" className="max-w-4xl mx-auto px-5 sm:px-8 py-16">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FFFBEB] text-[#92400E] text-[11px] font-extrabold uppercase tracking-wider mb-2">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#14171F] tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`rounded-3xl transition-colors ${
                  isOpen ? "bg-[#FFFBEB]" : "bg-[#F6F8FB] hover:bg-[#EEF2F7]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm sm:text-base font-black text-[#14171F]">
                    {item.q}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                    <SuxessIcon
                      name={isOpen ? "close" : "plus"}
                      size={15}
                      color="#14171F"
                    />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm font-semibold text-[#454C5E] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= FINAL EARLY ACCESS & STORE DOWNLOAD CTA ================= */}
      <section id="waitlist" className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <div className="bg-[#FFC300] rounded-[36px] p-8 sm:p-12 lg:p-14 text-center relative overflow-hidden">
          <SwirlCorner color="#14171F" opacity={0.1} size={190} />

          <div className="relative z-10 max-w-xl mx-auto">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#14171F] text-[11px] font-black uppercase tracking-wider mb-3">
              iOS & Android Launch Access
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#14171F] leading-tight">
              Ready to match with a verified tutor—or start teaching?
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#14171F]/80 mt-3 mb-6">
              Reserve your spot below and receive an instant invite link as we open access across Nigerian cities and online.
            </p>

            {/* Role Toggle */}
            <div className="inline-flex bg-white/75 p-1 rounded-full mb-4">
              <button
                type="button"
                onClick={() => setWaitlistRole("parent")}
                className={`px-4 py-1.5 rounded-full text-xs font-black transition-colors ${
                  waitlistRole === "parent"
                    ? "bg-[#14171F] text-white"
                    : "text-[#14171F]"
                }`}
              >
                Parent / Student
              </button>
              <button
                type="button"
                onClick={() => setWaitlistRole("teacher")}
                className={`px-4 py-1.5 rounded-full text-xs font-black transition-colors ${
                  waitlistRole === "teacher"
                    ? "bg-[#1FAF5A] text-white"
                    : "text-[#14171F]"
                }`}
              >
                Tutor / Educator
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitWaitlist(bottomEmail, setBottomEmail);
              }}
              className="bg-white p-2 rounded-full flex flex-col sm:flex-row gap-2 max-w-md mx-auto shadow-[0_14px_34px_rgba(20,23,31,0.10)]"
            >
              <input
                type="email"
                required
                value={bottomEmail}
                onChange={(e) => setBottomEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3 rounded-full bg-transparent text-sm font-bold text-[#14171F] placeholder:text-[#7B8398] outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 rounded-full bg-[#1FAF5A] hover:bg-[#158844] text-white text-sm font-black whitespace-nowrap transition-transform active:scale-[0.98] disabled:opacity-60"
              >
                {submitting ? "Joining..." : "Join Priority List"}
              </button>
            </form>

            {joinedMessage && (
              <p className="text-xs font-black text-[#14171F] mt-3">
                ✓ {joinedMessage}
              </p>
            )}

            {/* Store Badges */}
            <div className="mt-8 pt-6 border-t border-[#14171F]/10">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#14171F]/70 mb-3">
                Launching on iOS App Store & Google Play
              </p>
              <div className="flex flex-wrap justify-center items-center gap-3.5">
                <a
                  href="#waitlist"
                  className="transition-transform hover:scale-[1.03]"
                >
                  <img
                    src="/images/App store.svg"
                    alt="Download on the App Store"
                    className="h-11"
                  />
                </a>
                <a
                  href="#waitlist"
                  className="transition-transform hover:scale-[1.03]"
                >
                  <img
                    src="/images/google-play-store.png"
                    alt="Get it on Google Play"
                    className="h-11"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-10">
        <div className="bg-[#F6F8FB] rounded-3xl p-8 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E5EAF2]">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo.jpeg"
                  alt="Suxess"
                  className="w-9 h-9 rounded-2xl object-cover"
                />
                <span className="text-lg font-black text-[#14171F]">Suxess</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#454C5E] max-w-sm leading-relaxed">
                Nigeria's trusted tutor marketplace connecting parents and learners with NIN-verified educators for home visits and live online classes.
              </p>
              <p className="text-xs font-extrabold text-[#14171F]">
                Contact:{" "}
                <a
                  href="mailto:support@suxessedu.com"
                  className="text-[#1FAF5A] hover:underline"
                >
                  support@suxessedu.com
                </a>
              </p>
            </div>

            <div className="md:col-span-3 space-y-2">
              <p className="text-xs font-black uppercase tracking-wider text-[#7B8398] mb-2">
                Platform
              </p>
              <a
                href="#subjects"
                className="block text-xs font-bold text-[#454C5E] hover:text-[#14171F]"
              >
                Subjects & Curricula
              </a>
              <a
                href="#how-it-works"
                className="block text-xs font-bold text-[#454C5E] hover:text-[#14171F]"
              >
                How Matching Works
              </a>
              <a
                href="#safety"
                className="block text-xs font-bold text-[#454C5E] hover:text-[#14171F]"
              >
                Suxess Assured™
              </a>
              <a
                href="#for-tutors"
                className="block text-xs font-bold text-[#454C5E] hover:text-[#14171F]"
              >
                Become a Verified Tutor
              </a>
            </div>

            <div className="md:col-span-4 space-y-2">
              <p className="text-xs font-black uppercase tracking-wider text-[#7B8398] mb-2">
                Trust & Legal
              </p>
              <button
                type="button"
                onClick={() => setLegalModalKey("privacy")}
                className="block text-xs font-bold text-[#454C5E] hover:text-[#14171F]"
              >
                Privacy Policy (NDPA Compliant)
              </button>
              <button
                type="button"
                onClick={() => setLegalModalKey("terms")}
                className="block text-xs font-bold text-[#454C5E] hover:text-[#14171F]"
              >
                Terms of Service & Replacement Guarantee
              </button>
              <a
                href="#faq"
                className="block text-xs font-bold text-[#454C5E] hover:text-[#14171F]"
              >
                Safety & Payment FAQ
              </a>
              <Link
                to="/login"
                className="inline-block pt-1 text-xs font-extrabold text-[#7B8398] hover:text-[#14171F]"
              >
                Admin Studio →
              </Link>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-[#7B8398]">
            <span>© {new Date().getFullYear()} Suxess Educational Services. All rights reserved.</span>
            <span>Built for Safe Home & Online Learning Across Nigeria</span>
          </div>
        </div>
      </footer>

      {/* ================= CUSTOM LEGAL MODAL (PRIVACY / TERMS) ================= */}
      {activeLegalDoc && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#14171F]/40 backdrop-blur-[2px]"
            onClick={() => setLegalModalKey(null)}
          />
          <div className="relative z-10 w-full max-w-lg max-h-[85vh] bg-white rounded-3xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(20,23,31,0.18)] flex flex-col overflow-hidden animate-scale-in">
            <SwirlCorner color="#FFC300" opacity={0.14} size={130} />

            <div className="relative z-10 flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFFBEB] text-[#92400E] text-[10px] font-black uppercase tracking-wider mb-1.5">
                  {activeLegalDoc.eyebrow}
                </span>
                <h3 className="text-xl font-black text-[#14171F]">
                  {activeLegalDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLegalModalKey(null)}
                className="w-9 h-9 rounded-full bg-[#F6F8FB] flex items-center justify-center shrink-0"
              >
                <SuxessIcon name="close" size={15} color="#14171F" />
              </button>
            </div>

            <div className="relative z-10 flex-1 overflow-y-auto space-y-4 pr-1">
              {activeLegalDoc.sections.map((sec) => (
                <div key={sec.h} className="bg-[#F6F8FB] rounded-2xl p-4">
                  <h4 className="text-sm font-black text-[#14171F] mb-1">
                    {sec.h}
                  </h4>
                  <p className="text-xs sm:text-sm font-semibold text-[#454C5E] leading-relaxed">
                    {sec.p}
                  </p>
                </div>
              ))}
            </div>

            <div className="relative z-10 pt-5">
              <button
                type="button"
                onClick={() => setLegalModalKey(null)}
                className="w-full h-11 rounded-full bg-[#14171F] text-white text-xs font-black"
              >
                Close Document
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
