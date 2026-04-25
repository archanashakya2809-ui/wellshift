"use client";
import { useApp } from "@/lib/AppContext";

const NAV_ITEMS = [
  { id: "home", icon: "🏠", label: "Home" },
  { id: "recover", icon: "💗", label: "Recover" },
  { id: "progress", icon: "📈", label: "Progress" },
  { id: "coach", icon: "💬", label: "Coach" },
  { id: "profile", icon: "👤", label: "Profile" },
];

export default function BottomNav() {
  const { screen, setScreen } = useApp();

  return (
    <div className="fixed bottom-0 left-0 right-0 flex justify-center pb-6 z-50 pointer-events-none">
      <div
        className="pointer-events-auto flex items-center gap-1 px-4 py-3 rounded-full"
        style={{ background: "rgba(20,20,20,0.95)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => setScreen(item.id)}
            className="flex flex-col items-center px-4 py-1 gap-0.5 rounded-full transition-all"
          >
            <span className="text-xl leading-none">{item.icon}</span>
            <span
              className="text-[10px] font-semibold tracking-wide transition-colors"
              style={{ color: screen === item.id ? "#3DFF6E" : "#555555" }}
            >
              {item.label.toUpperCase()}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
