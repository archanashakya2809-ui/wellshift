"use client";
import { useApp } from "@/lib/AppContext";
import { SESSIONS } from "@/lib/sessions";

export default function ProgressScreen() {
  const { user } = useApp();

  const today = new Date();
  const grid: number[] = Array.from({ length: 84 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (83 - i));
    return user.completedSessions.filter(s => new Date(s.completedAt).toDateString() === d.toDateString()).length;
  });

  const recentSessions = [...user.completedSessions].reverse().slice(0, 10);

  const topSession = SESSIONS.reduce<{ name: string; count: number } | null>((best, s) => {
    const count = user.completedSessions.filter(cs => cs.sessionId === s.id).length;
    return !best || count > best.count ? { name: s.name, count } : best;
  }, null);

  return (
    <div className="flex flex-col gap-6 pb-24 lg:pb-6 stagger-children">

      {/* ── TOP STATS ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: "🔥", color: "#FF4B00", value: user.currentStreak, label: "Current Streak", suffix: "days" },
          { icon: "🏆", color: "#FFD700", value: user.longestStreak, label: "Longest Streak", suffix: "days" },
          { icon: "⏱", color: "#2979FF", value: user.totalMinutes, label: "Time Recovered", suffix: "min" },
          { icon: "⚡", color: "#3DFF6E", value: user.completedSessions.length, label: "Total Sessions", suffix: "" },
        ].map((s, i) => (
          <div key={i} className="ws-card p-5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <span className="ws-label" style={{ color: "#333", fontSize: 10 }}>ALL TIME</span>
            </div>
            <p className="font-black text-white leading-tight" style={{ fontSize: 28 }}>
              {s.value}
              {s.suffix && <span className="text-base font-normal ml-1" style={{ color: "#555" }}>{s.suffix}</span>}
            </p>
            <p className="ws-caption text-xs">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── TWO-COLUMN ON DESKTOP ── */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-6">
        <div className="flex flex-col gap-6">

          {/* Contribution grid */}
          <div className="ws-card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="ws-h2 text-base mb-0.5">Activity</h3>
                <p className="ws-caption text-xs">Last 12 weeks</p>
              </div>
              <div className="flex items-center gap-1.5 text-[10px]" style={{ color: "#444" }}>
                <span>Less</span>
                {["#1d1d1d", "#0a5c0f", "#1a9e28", "#3DFF6E"].map(c => (
                  <span key={c} className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: c, display: "inline-block" }} />
                ))}
                <span>More</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 3 }}>
              {Array.from({ length: 7 }).map((_, row) =>
                Array.from({ length: 12 }).map((_, col) => {
                  const idx = col * 7 + row;
                  const count = grid[idx] ?? 0;
                  const bg = count === 0 ? "#1d1d1d" : count === 1 ? "#0a5c0f" : count === 2 ? "#1a9e28" : "#3DFF6E";
                  return (
                    <div
                      key={`${row}-${col}`}
                      title={`${count} session${count !== 1 ? "s" : ""}`}
                      style={{ background: bg, borderRadius: 3, aspectRatio: "1", width: "100%" }}
                    />
                  );
                })
              )}
            </div>
          </div>

          {/* Recent sessions list */}
          <div className="ws-card overflow-hidden">
            <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <h3 className="ws-h2 text-base">Recent Sessions</h3>
            </div>
            {recentSessions.length === 0 ? (
              <div className="px-5 py-12 text-center">
                <p className="text-3xl mb-3">🌱</p>
                <p className="ws-body text-sm">No sessions yet. Start one from the Recover tab.</p>
              </div>
            ) : (
              <div>
                {recentSessions.map((cs, i) => {
                  const session = SESSIONS.find(s => s.id === cs.sessionId);
                  const d = new Date(cs.completedAt);
                  const isLast = i === recentSessions.length - 1;
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between px-5 py-3.5"
                      style={{ borderBottom: isLast ? "none" : "1px solid rgba(255,255,255,0.05)" }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs"
                          style={{ background: "var(--surface-3)" }}>
                          ⚡
                        </div>
                        <div>
                          <p className="text-white font-medium text-sm leading-tight">{session?.name ?? cs.sessionId}</p>
                          <p className="ws-caption text-[11px] mt-0.5">
                            {d.toLocaleDateString([], { month: "short", day: "numeric" })} · {d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </p>
                        </div>
                      </div>
                      <span className="ws-caption text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--surface-3)" }}>
                        {Math.max(1, Math.round(cs.durationSeconds / 60))}m
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="hidden xl:flex flex-col gap-4">
          {/* Top session */}
          {topSession && topSession.count > 0 && (
            <div className="ws-card p-5">
              <p className="ws-label mb-3">Favourite Session</p>
              <p className="text-3xl mb-2">⭐</p>
              <p className="text-white font-bold text-sm mb-1">{topSession.name}</p>
              <p className="ws-caption text-xs">Completed {topSession.count}× total</p>
            </div>
          )}

          {/* Streak calendar mini */}
          <div className="ws-card p-5">
            <p className="ws-label mb-4">This Week</p>
            <div className="flex gap-2 justify-between">
              {["M","T","W","T","F","S","S"].map((day, i) => {
                const d = new Date();
                const dow = d.getDay();
                const diff = i - ((dow + 6) % 7); // Mon-based
                const target = new Date(d);
                target.setDate(d.getDate() + diff);
                const done = user.completedSessions.some(cs => new Date(cs.completedAt).toDateString() === target.toDateString());
                const isToday = target.toDateString() === d.toDateString();
                return (
                  <div key={i} className="flex flex-col items-center gap-1.5">
                    <p className="text-[10px] font-bold" style={{ color: isToday ? "#3DFF6E" : "#444" }}>{day}</p>
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-xs"
                      style={{
                        background: done ? "#3DFF6E" : isToday ? "rgba(61,255,110,0.1)" : "var(--surface-3)",
                        border: isToday ? "1px solid rgba(61,255,110,0.3)" : "1px solid transparent",
                        color: done ? "#000" : "#444",
                        fontWeight: done ? 700 : 400,
                      }}
                    >
                      {done ? "✓" : ""}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Wellness breakdown */}
          <div className="ws-card p-5">
            <p className="ws-label mb-4">Score Breakdown</p>
            <div className="flex flex-col gap-3">
              {[
                { label: "Sessions", pct: Math.min(100, user.completedSessions.length * 6), color: "#3DFF6E" },
                { label: "Streak", pct: Math.min(100, user.currentStreak * 10), color: "#FF4B00" },
                { label: "Recency", pct: user.lastSessionDate === new Date().toDateString() ? 100 : 40, color: "#2979FF" },
              ].map(b => (
                <div key={b.label}>
                  <div className="flex justify-between text-[11px] mb-1.5">
                    <span style={{ color: "#666" }}>{b.label}</span>
                    <span style={{ color: b.color }}>{b.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: "var(--surface-3)" }}>
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${b.pct}%`, background: b.color, boxShadow: `0 0 8px ${b.color}66` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
