"use client";
import { useState } from "react";
import { useApp } from "@/lib/AppContext";
import { SESSIONS } from "@/lib/sessions";
import { FilterPill } from "@/components/OptionButton";

const FILTERS = ["All", "Neck", "Back", "Eyes", "Wrist", "Breath", "Energy", "Recovery"];

const CATEGORY_ICONS: Record<string, string> = {
  Neck: "🦴", Back: "🪑", Eyes: "👁️", Wrist: "🤲",
  Breath: "🌬️", Energy: "⚡", Recovery: "🌙", default: "✨",
};

export default function RecoverScreen() {
  const { setScreen } = useApp();
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? SESSIONS
    : SESSIONS.filter(s =>
        s.category.toLowerCase().includes(activeFilter.toLowerCase()) ||
        activeFilter.toLowerCase().includes(s.category.toLowerCase())
      );

  return (
    <div className="flex flex-col gap-6 pb-24 lg:pb-6 stagger-children">

      {/* Summary stat row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { val: SESSIONS.length, label: "sessions", icon: "⚡", color: "#3DFF6E" },
          { val: "45s", label: "shortest", icon: "⏱", color: "#2979FF" },
          { val: "5 min", label: "longest", icon: "🌙", color: "#FFD700" },
        ].map((s, i) => (
          <div key={i} className="ws-card p-4 flex flex-col gap-1">
            <span style={{ fontSize: 18 }}>{s.icon}</span>
            <span className="font-black text-white text-lg leading-tight" style={{ color: s.color }}>{s.val}</span>
            <span className="ws-caption text-xs">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
        {FILTERS.map(f => (
          <FilterPill
            key={f}
            label={f}
            active={activeFilter === f}
            onClick={() => setActiveFilter(f)}
          />
        ))}
      </div>

      {/* Session grid — consistent equal-height cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(session => {
          const icon = CATEGORY_ICONS[session.category] ?? CATEGORY_ICONS.default;
          return (
            <button
              key={session.id}
              onClick={() => setScreen(`session:${session.id}`)}
              className={`group relative rounded-2xl text-left flex flex-col overflow-hidden transition-all hover:scale-[1.02] hover:brightness-110 bg-gradient-to-b ${session.gradient}`}
              style={{
                minHeight: 160,
                border: "1px solid rgba(255,255,255,0.07)",
                padding: "20px 20px",
              }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-3">
                <span
                  className="text-[11px] font-black tracking-wider px-2.5 py-1 rounded-full"
                  style={{ background: session.badgeColor + "28", color: session.badgeColor }}
                >
                  {session.badge}
                </span>
                <span className="text-xl opacity-70">{icon}</span>
              </div>

              {/* Text block — pushed to bottom */}
              <div className="mt-auto">
                <p className="text-white font-bold text-base leading-tight mb-1">{session.name}</p>
                <p className="ws-caption text-xs leading-snug line-clamp-2">{session.description}</p>
              </div>

              {/* Hover arrow */}
              <span
                className="absolute bottom-5 right-5 text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: "#3DFF6E" }}
              >→</span>
            </button>
          );
        })}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="ws-card p-12 text-center">
          <p className="text-3xl mb-3">🔍</p>
          <p className="ws-body">No sessions in this category yet.</p>
        </div>
      )}
    </div>
  );
}
