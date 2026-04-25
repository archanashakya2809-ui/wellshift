"use client";
import { useApp } from "@/lib/AppContext";
import { SESSIONS } from "@/lib/sessions";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function WellnessRing({ score }: { score: number }) {
  const R = 54;
  const circ = 2 * Math.PI * R;
  const arc = circ * 0.75;
  const filled = (score / 100) * arc;
  const offset = circ * 0.125;

  return (
    <svg width={130} height={130} viewBox="0 0 130 130" className="rotate-[135deg] flex-shrink-0">
      <circle cx={65} cy={65} r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={9}
        strokeDasharray={`${arc} ${circ - arc}`} strokeDashoffset={-offset} strokeLinecap="round" />
      <circle cx={65} cy={65} r={R} fill="none" stroke="#FFD700" strokeWidth={9}
        strokeDasharray={`${filled} ${circ - filled}`} strokeDashoffset={-offset} strokeLinecap="round"
        style={{ transition: "stroke-dasharray 1.2s cubic-bezier(0.22,1,0.36,1)", filter: "drop-shadow(0 0 6px rgba(255,215,0,0.5))" }} />
    </svg>
  );
}

function StatPill({ value, label, color }: { value: string | number; label: string; color?: string }) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl" style={{ background: "var(--surface-3)", border: "1px solid rgba(255,255,255,0.07)" }}>
      <span className="text-xl font-black" style={{ color: color ?? "#fff" }}>{value}</span>
      <span className="ws-body text-xs">{label}</span>
    </div>
  );
}

export default function HomeScreen() {
  const { user, setScreen } = useApp();
  const todaySessions = SESSIONS.slice(0, 3);

  return (
    <div className="flex flex-col gap-6 pb-24 lg:pb-6 stagger-children">

      {/* ── HERO WELLNESS CARD ── */}
      <div className="ws-card-green relative overflow-hidden" style={{ padding: "28px 28px" }}>
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none" style={{ background: "radial-gradient(circle at 80% 20%, rgba(61,255,110,0.06) 0%, transparent 60%)" }} />

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Score ring */}
          <div className="relative flex-shrink-0">
            <WellnessRing score={user.wellnessScore} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-white leading-none">{user.wellnessScore}</span>
              <span className="ws-label" style={{ fontSize: 9 }}>Score</span>
            </div>
          </div>

          {/* Right copy */}
          <div className="flex-1 min-w-0">
            <p className="ws-label mb-1">Wellness score</p>
            <h2 className="text-white font-bold text-xl mb-1 leading-tight">
              {getGreeting()}, {user.name?.split(" ")[0] || "friend"} 👋
            </h2>
            <p className="ws-body text-sm mb-5">
              {user.completedSessions.length === 0
                ? "Complete your first session to start building your score."
                : `You've done ${user.completedSessions.length} session${user.completedSessions.length !== 1 ? "s" : ""}. Keep it up.`}
            </p>

            <div className="flex flex-wrap gap-2.5">
              <StatPill value={`${user.currentStreak}d`} label="streak" color="#FF4B00" />
              <StatPill value={user.totalMinutes} label="min" color="#2979FF" />
              <StatPill value={user.completedSessions.length} label="sessions" color="#3DFF6E" />
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={() => setScreen("recover")}
            className="hidden sm:flex flex-shrink-0 items-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-black transition-all hover:brightness-110 hover:scale-[1.02]"
            style={{ background: "#3DFF6E" }}
          >
            Start session →
          </button>
        </div>

        {/* Mobile CTA */}
        <button
          onClick={() => setScreen("recover")}
          className="sm:hidden mt-5 w-full py-3.5 rounded-full text-sm font-bold text-black hover:brightness-110 transition-all"
          style={{ background: "#3DFF6E" }}
        >
          Start a session →
        </button>
      </div>

      {/* ── TWO COLUMN ON DESKTOP ── */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">

        {/* Left column */}
        <div className="flex flex-col gap-6">

          {/* Smart Alerts */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="ws-h2 text-base">Smart Alerts</h3>
              <span className="ws-caption">Auto-generated</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { color: "#FF4B00", icon: "🔥", title: `${user.currentStreak}-day streak`, sub: "Keep it alive today", id: "neck-reset" },
                { color: "#FFD700", icon: "👁️", title: "20-20-20 break", sub: "25 sec for your eyes", id: "eye-reset" },
                { color: "#2979FF", icon: "❄️", title: "Cold Breath", sub: "Reset nervous system", id: "cold-breath" },
              ].map((alert, i) => (
                <button
                  key={i}
                  onClick={() => setScreen(`session:${alert.id}`)}
                  className="flex items-start gap-3 text-left p-4 rounded-xl w-full transition-all hover:scale-[1.01] hover:brightness-105"
                  style={{
                    background: "var(--surface-2)",
                    border: `1px solid rgba(255,255,255,0.07)`,
                    borderLeft: `3px solid ${alert.color}`,
                  }}
                >
                  <span className="flex-shrink-0 mt-0.5 text-lg leading-none">{alert.icon}</span>
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm leading-tight">{alert.title}</p>
                    <p className="ws-caption mt-0.5">{alert.sub}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Today's Plan */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="ws-h2 text-base">Today&apos;s Plan</h3>
              <button onClick={() => setScreen("recover")} className="ws-caption hover:text-white transition-colors text-xs">
                View all →
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {todaySessions.map((session, idx) => {
                const done = user.completedSessions.some(cs => {
                  const d = new Date(cs.completedAt).toDateString();
                  return cs.sessionId === session.id && d === new Date().toDateString();
                });
                return (
                  <button
                    key={session.id}
                    onClick={() => !done && setScreen(`session:${session.id}`)}
                    className="group flex items-center gap-4 p-4 rounded-xl w-full text-left transition-all"
                    style={{
                      background: done ? "var(--surface-1)" : "var(--surface-2)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      opacity: done ? 0.55 : 1,
                      animationDelay: `${(idx + 2) * 0.05}s`,
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-black"
                      style={{ background: session.badgeColor + "20", color: session.badgeColor }}
                    >
                      {done ? "✓" : session.badge.replace(" ", "")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold text-sm leading-tight">{session.name}</p>
                      <p className="ws-caption mt-0.5 truncate">{session.description}</p>
                    </div>
                    {!done && (
                      <span className="text-sm flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#3DFF6E" }}>→</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column (desktop only) */}
        <div className="hidden xl:flex flex-col gap-4">
          {/* Quick stats */}
          <div className="ws-card p-5">
            <h4 className="ws-label mb-4">Your Stats</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Total sessions", value: user.completedSessions.length, icon: "⚡", color: "#3DFF6E" },
                { label: "Best streak", value: `${user.longestStreak}d`, icon: "🏆", color: "#FFD700" },
                { label: "Minutes recovered", value: user.totalMinutes, icon: "⏱", color: "#2979FF" },
                { label: "Freezes left", value: user.streakFreezes, icon: "❄️", color: "#00bcd4" },
              ].map(s => (
                <div key={s.label} className="flex items-center justify-between py-2.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div className="flex items-center gap-2.5">
                    <span style={{ fontSize: 15 }}>{s.icon}</span>
                    <span className="text-sm" style={{ color: "#666" }}>{s.label}</span>
                  </div>
                  <span className="font-bold text-sm" style={{ color: s.color }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sage mini-prompt */}
          <div className="ws-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <span style={{ color: "#FFD700" }}>✦</span>
              <h4 className="text-white font-semibold text-sm">Ask Sage</h4>
            </div>
            <p className="ws-caption text-xs mb-4 leading-relaxed">Neck pain? Can&apos;t focus? Burning out? Sage has a 60-second protocol for you.</p>
            <button
              onClick={() => setScreen("coach")}
              className="w-full py-2.5 rounded-full text-xs font-bold text-black hover:brightness-110 transition-all"
              style={{ background: "#3DFF6E" }}
            >
              Talk to Sage →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
