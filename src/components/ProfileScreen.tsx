"use client";
import { useApp } from "@/lib/AppContext";

const ACHIEVEMENTS = [
  { icon: "🌱", name: "First Week",  days: 7,   color: "#3DFF6E" },
  { icon: "🔥", name: "Two Weeks",  days: 14,  color: "#FF4B00" },
  { icon: "💪", name: "Monthly",    days: 30,  color: "#2979FF" },
  { icon: "🏔", name: "Solid",      days: 60,  color: "#9C27B0" },
  { icon: "💎", name: "Centurion",  days: 100, color: "#FFD700" },
  { icon: "👑", name: "Year",       days: 365, color: "#FF9800" },
];

function SectionHeader({ label }: { label: string }) {
  return <p className="ws-label mb-3">{label}</p>;
}

export default function ProfileScreen() {
  const { user, logout } = useApp();

  return (
    <div className="flex flex-col gap-6 pb-24 lg:pb-6 stagger-children">

      {/* ── USER HERO ── */}
      <div className="ws-card p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #00C9A7, #2979FF)" }}
        >
          {user.name?.charAt(0)?.toUpperCase() ?? "?"}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold text-white leading-tight">{user.name || "User"}</h2>
          <p className="ws-caption mt-0.5 mb-3">{user.email || "No email"}</p>
          <div className="flex flex-wrap gap-2">
            {user.jobType && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "var(--surface-3)", color: "#888" }}>
                {user.jobType}
              </span>
            )}
            {user.workSetup && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "var(--surface-3)", color: "#888" }}>
                {user.workSetup}
              </span>
            )}
            {user.primaryFocus && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "rgba(61,255,110,0.1)", color: "#3DFF6E", border: "1px solid rgba(61,255,110,0.2)" }}>
                Focus: {user.primaryFocus}
              </span>
            )}
          </div>
        </div>
        <button
          className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors hover:bg-white/5"
          style={{ color: "#666", border: "1px solid rgba(255,255,255,0.1)" }}
          onClick={() => {/* edit profile */ }}
        >
          Edit
        </button>
      </div>

      {/* ── STREAK & FREEZE ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: "🔥", color: "#FF4B00", value: user.currentStreak, label: "Current Streak", unit: "days" },
          { icon: "🏆", color: "#FFD700", value: user.longestStreak,  label: "Longest Streak", unit: "days" },
          { icon: "❄️", color: "#00bcd4", value: user.streakFreezes,  label: "Freezes Left",   unit: "" },
          { icon: "📊", color: "#3DFF6E", value: user.wellnessScore,  label: "Wellness Score", unit: "/ 100" },
        ].map((s, i) => (
          <div key={i} className="ws-card p-5 flex flex-col gap-2">
            <span style={{ fontSize: 22 }}>{s.icon}</span>
            <p className="font-black text-white leading-none" style={{ fontSize: 26, color: s.color }}>
              {s.value}
              {s.unit && <span className="text-xs font-normal ml-1" style={{ color: "#555" }}>{s.unit}</span>}
            </p>
            <p className="ws-caption text-xs">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── ACHIEVEMENTS ── */}
      <div>
        <SectionHeader label="Achievements" />
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {ACHIEVEMENTS.map(ach => {
            const unlocked = user.longestStreak >= ach.days;
            return (
              <div
                key={ach.name}
                className="ws-card p-4 flex flex-col items-center gap-2 text-center transition-all"
                style={{
                  opacity: unlocked ? 1 : 0.3,
                  boxShadow: unlocked ? `0 0 0 1px ${ach.color}30, 0 4px 16px ${ach.color}10` : undefined,
                  border: unlocked ? `1px solid ${ach.color}30` : "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <span className="text-2xl" style={{ filter: unlocked ? "none" : "grayscale(1)" }}>{ach.icon}</span>
                <p className="text-xs font-semibold text-white leading-tight">{ach.name}</p>
                <p className="ws-caption text-[10px]">{ach.days}d</p>
                {unlocked && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: ach.color + "20", color: ach.color }}>
                    ✓ Earned
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── PROFILE DETAILS ── */}
      <div>
        <SectionHeader label="Your Profile" />
        <div className="ws-card overflow-hidden">
          {[
            { label: "Job", value: user.jobType ?? "—" },
            { label: "Workspace", value: user.workSetup ?? "—" },
            { label: "Pain areas", value: user.painAreas?.length ? user.painAreas.join(", ") : "—" },
            { label: "Primary focus", value: user.primaryFocus ?? "—" },
            { label: "Total sessions", value: String(user.completedSessions.length) },
            { label: "Time recovered", value: `${user.totalMinutes} min` },
          ].map((row, i, arr) => (
            <div
              key={row.label}
              className="flex items-center justify-between px-5 py-3.5"
              style={{ borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}
            >
              <span className="text-sm" style={{ color: "#666" }}>{row.label}</span>
              <span className="text-sm font-medium text-white text-right ml-4 max-w-[55%] truncate">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── SIGN OUT ── */}
      <div className="flex justify-center pt-2 pb-4">
        <button
          onClick={logout}
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all hover:bg-white/5 hover:text-white"
          style={{ color: "#444", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          Sign out →
        </button>
      </div>
    </div>
  );
}
