"use client";
import { useState, useRef, useEffect } from "react";
import { useApp } from "@/lib/AppContext";

const QUICK_PROMPTS = [
  { text: "My neck has been killing me for 3 days", icon: "🦴" },
  { text: "Big presentation tomorrow — help me prep", icon: "🎤" },
  { text: "I haven't slept well this week", icon: "🌙" },
  { text: "I'm feeling burnt out", icon: "🔥" },
];

const AI_RESPONSES: Record<string, string> = {
  "My neck has been killing me for 3 days":
    "That's chronic tech neck — 3 days signals the deep cervical flexors are fatigued. Protocol: Chin Tucks × 10 (3 sec hold each) → Thread-the-Needle 30s each side → Eagle Arms 20s. Repeat for 5 days. Also check screen height — should be at or slightly below eye level.",
  "Big presentation tomorrow — help me prep":
    "Tonight: 4-7-8 breathing × 5 rounds (the strongest parasympathetic protocol known). Morning: Box Breathing 4 minutes. 30 min before: Physiological Sigh twice. You'll enter with elevated HRV and a calm amygdala.",
  "I haven't slept well this week":
    "Poor sleep raises cortisol 30%. Skip Cold Breath today. Do Evening Wind-Down instead — 4-7-8 breathing at the end, lights low, no screens 20 min prior. No power breathing after 7PM. Your recovery mode is activated for the next 7 days.",
  "I'm feeling burnt out":
    "Burnout is neurobiological depletion, not laziness. For the next 7 days: 1 session/day max — Evening Wind-Down only. No streak pressure. If this persists, I'm going to recommend speaking to someone. You're worth taking seriously.",
};

interface Message { role: "user" | "ai"; text: string; }

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl w-fit" style={{ background: "var(--surface-2)", border: "1px solid rgba(255,255,255,0.07)" }}>
      {[0,1,2].map(i => (
        <div key={i} className="w-1.5 h-1.5 rounded-full animate-breathe" style={{ background: "#555", animationDelay: `${i * 0.2}s`, animationDuration: "1.2s" }} />
      ))}
    </div>
  );
}

export default function CoachScreen() {
  const { user } = useApp();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (text: string) => {
    const aiText = AI_RESPONSES[text] ??
      `Based on your ${user.completedSessions.length} sessions and ${user.currentStreak}-day streak, here's your protocol: Start with a Physiological Sigh right now — double inhale, long exhale. Then tell me more.`;
    setMessages(prev => [...prev, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { role: "ai", text: aiText }]);
    }, 1200);
  };

  const hasMessages = messages.length > 0;

  return (
    <div className="flex flex-col gap-0 pb-24 lg:pb-6" style={{ minHeight: "calc(100vh - 5rem)" }}>

      {/* ── CHAT AREA ── */}
      <div className="flex-1 flex flex-col gap-4 overflow-y-auto pb-4">

        {/* Greeting card — only shown when empty */}
        {!hasMessages && (
          <div className="ws-card-green p-6 animate-fade-up">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(255,215,0,0.15)", border: "1px solid rgba(255,215,0,0.2)" }}>
                <span style={{ color: "#FFD700" }}>✦</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-0.5">Sage — AI Coach</p>
                <p className="ws-body text-sm leading-relaxed">
                  Hey {user.name?.split(" ")[0] || "there"}. I know your work pattern and pain history.
                  Tell me what&apos;s going on — neck, eyes, focus, sleep — and I&apos;ll give you a 60-second protocol.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Quick prompts grid */}
        {!hasMessages && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {QUICK_PROMPTS.map((p, i) => (
              <button
                key={i}
                onClick={() => sendMessage(p.text)}
                className="group flex items-center gap-3 text-left px-4 py-3.5 rounded-xl transition-all hover:scale-[1.01]"
                style={{
                  background: "var(--surface-2)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  animationDelay: `${i * 0.06}s`,
                }}
              >
                <span className="text-lg flex-shrink-0">{p.icon}</span>
                <p className="text-sm font-medium leading-snug" style={{ color: "#ccc" }}>{p.text}</p>
                <span className="ml-auto text-xs opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" style={{ color: "#3DFF6E" }}>→</span>
              </button>
            ))}
          </div>
        )}

        {/* Message thread */}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} animate-fade-up`}>
            <div className={`max-w-[80%] sm:max-w-[68%]`}>
              {m.role === "ai" && (
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="text-xs" style={{ color: "#FFD700" }}>✦</span>
                  <span className="text-xs font-semibold" style={{ color: "#888" }}>Sage</span>
                </div>
              )}
              <div
                className="px-4 py-3 rounded-2xl text-sm leading-relaxed"
                style={{
                  background: m.role === "user" ? "#3DFF6E" : "var(--surface-2)",
                  color: m.role === "user" ? "#000" : "#ddd",
                  border: m.role === "ai" ? "1px solid rgba(255,255,255,0.07)" : "none",
                }}
              >
                {m.text}
              </div>
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex justify-start animate-fade-in">
            <div>
              <p className="text-xs font-semibold mb-1.5 ml-1" style={{ color: "#888" }}>✦ Sage is thinking…</p>
              <TypingIndicator />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── INPUT BAR — sticky ── */}
      <div
        className="sticky bottom-0 pt-3 pb-1 -mx-6 lg:-mx-8 px-6 lg:px-8"
        style={{ background: "rgba(10,10,10,0.95)", backdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-xl"
          style={{ background: "var(--surface-2)", border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <span style={{ color: "#FFD700", fontSize: 14 }}>✦</span>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && input.trim() && sendMessage(input.trim())}
            placeholder="Ask Sage anything…"
            className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-[#444]"
          />
          <button
            onClick={() => input.trim() && sendMessage(input.trim())}
            disabled={!input.trim() || typing}
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all hover:brightness-110 disabled:opacity-40"
            style={{ background: input.trim() && !typing ? "#3DFF6E" : "var(--surface-3)" }}
          >
            <span className="text-xs font-black" style={{ color: input.trim() && !typing ? "#000" : "#555" }}>→</span>
          </button>
        </div>
        {hasMessages && (
          <p className="ws-caption text-[10px] text-center mt-1.5">
            Sage provides recovery protocols, not medical advice.
          </p>
        )}
      </div>
    </div>
  );
}
