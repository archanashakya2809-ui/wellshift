"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { useApp } from "@/lib/AppContext";
import { SESSION_MAP, Session, SessionStep } from "@/lib/sessions";

function SnowflakeVisual() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-[120px] animate-breathe" style={{ filter: "drop-shadow(0 0 30px #2979FF)" }}>❄️</div>
    </div>
  );
}

function CirclesVisual({ label }: { label?: string }) {
  return (
    <div className="relative flex items-center justify-center w-56 h-56">
      {/* Outer glow ring */}
      <div className="absolute w-56 h-56 rounded-full border-2 animate-glow-blue" style={{ borderColor: "#2979FF44" }} />
      <div className="absolute w-44 h-44 rounded-full border animate-glow-blue" style={{ borderColor: "#2979FF66", animationDelay: "0.5s" }} />
      {/* Inner filled circle */}
      <div className="w-32 h-32 rounded-full flex flex-col items-center justify-center" style={{ background: "#2979FF", boxShadow: "0 0 40px #2979FF" }}>
        <span className="text-white font-black text-sm tracking-wide">BREATHE</span>
        {label && <span className="text-white/60 text-xs mt-1">{label}</span>}
      </div>
    </div>
  );
}

function MountainVisual() {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-[100px]" style={{ filter: "drop-shadow(0 0 20px rgba(255,255,255,0.2))" }}>🏔️</span>
      <p className="text-xs font-bold tracking-[0.25em] uppercase" style={{ color: "#555555" }}>Look 20 Feet Away</p>
    </div>
  );
}

function BreatheVisual() {
  return (
    <div className="relative flex items-center justify-center w-48 h-48">
      <div className="absolute w-48 h-48 rounded-full animate-breathe opacity-20" style={{ background: "#3DFF6E" }} />
      <div className="w-32 h-32 rounded-full animate-breathe flex items-center justify-center" style={{ background: "radial-gradient(circle, #3DFF6E40, #3DFF6E10)", border: "2px solid #3DFF6E44" }}>
        <span className="text-3xl">🌬️</span>
      </div>
    </div>
  );
}

function StepVisual({ step }: { step: SessionStep }) {
  switch (step.visual) {
    case "snowflake": return <SnowflakeVisual />;
    case "circles": return <CirclesVisual label={step.name} />;
    case "mountain": return <MountainVisual />;
    case "breathe": return <BreatheVisual />;
    default: return <div className="text-7xl opacity-50">💫</div>;
  }
}

function CompletionScreen({ session, onHome, onNext }: { session: Session; onHome: () => void; onNext: () => void }) {
  const { user } = useApp();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 px-6 animate-fade-up" style={{ background: "linear-gradient(180deg, #0d1b2a, #0A0A0A)" }}>
      <div className="flex items-center justify-center w-28 h-28 rounded-full" style={{ border: "3px solid #3DFF6E", boxShadow: "0 0 40px rgba(61,255,110,0.3)" }}>
        <span className="text-5xl">✓</span>
      </div>
      <h1 className="text-7xl font-black text-white">Done.</h1>
      <p style={{ color: "#888888" }}>+{Math.ceil(session.durationSeconds / 60 * 5)} wellness points</p>
      <div className="rounded-2xl p-6 w-full max-w-xs flex items-center gap-4" style={{ background: "#1a1a1a" }}>
        <span className="text-3xl">🔥</span>
        <div>
          <p className="text-xl font-black text-white">{user.currentStreak}-day streak</p>
          <p className="text-sm" style={{ color: "#888888" }}>Best: {user.longestStreak} days</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <button onClick={onHome} className="w-full py-4 rounded-full font-bold text-black text-lg" style={{ background: "#3DFF6E" }}>Return home</button>
        <button onClick={onNext} className="w-full py-4 rounded-full font-bold text-white text-lg" style={{ background: "#1a1a1a" }}>Another session</button>
      </div>
    </div>
  );
}

export default function SessionPlayer({ sessionId }: { sessionId: string }) {
  const { completeSession, setScreen } = useApp();
  const session = SESSION_MAP[sessionId];

  const [stepIdx, setStepIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timeUp, setTimeUp] = useState(0); // for countUp
  const [paused, setPaused] = useState(false);
  const [done, setDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentStep: SessionStep | undefined = session?.steps[stepIdx];
  const totalSteps = session?.steps.length ?? 0;

  // Overall progress
  const totalDuration = session?.steps.reduce((sum, s) => sum + s.duration, 0) ?? 1;
  const elapsed = session?.steps.slice(0, stepIdx).reduce((sum, s) => sum + s.duration, 0) ?? 0;
  const progressPct = ((elapsed + (currentStep ? currentStep.duration - timeLeft : 0)) / totalDuration) * 100;

  const advanceStep = useCallback(() => {
    if (!session) return;
    const nextIdx = stepIdx + 1;
    if (nextIdx >= session.steps.length) {
      completeSession(session.id, session.durationSeconds);
      setDone(true);
    } else {
      setStepIdx(nextIdx);
      setTimeLeft(session.steps[nextIdx].duration);
      setTimeUp(0);
    }
  }, [session, stepIdx, completeSession]);

  // Initialize
  useEffect(() => {
    if (session && currentStep) {
      setTimeLeft(currentStep.duration);
      setTimeUp(0);
    }
  }, [session, currentStep?.name]); // eslint-disable-line

  // Tick
  useEffect(() => {
    if (paused || done || !currentStep) return;
    timerRef.current = setInterval(() => {
      if (currentStep.countUp) {
        setTimeUp(t => t + 1);
      } else {
        setTimeLeft(t => {
          if (t <= 1) {
            advanceStep();
            return 0;
          }
          return t - 1;
        });
      }
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [paused, done, currentStep, advanceStep]);

  if (!session) return <div className="min-h-screen flex items-center justify-center text-white">Session not found.</div>;

  if (done) return <CompletionScreen session={session} onHome={() => setScreen("home")} onNext={() => setScreen("recover")} />;

  const displayTime = currentStep?.countUp ? timeUp : timeLeft;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "linear-gradient(180deg, #0d1b2a 0%, #0a0a0a 100%)" }}>
      {/* Thin progress bar at top */}
      <div className="w-full h-[2px]" style={{ background: "#1a1a1a" }}>
        <div className="h-full transition-all" style={{ width: `${progressPct}%`, background: "#2979FF" }} />
      </div>

      {/* Header */}
      <div className="flex items-start justify-between px-5 pt-6 pb-2">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] uppercase mb-1" style={{ color: "#555555" }}>
            Step {stepIdx + 1} of {totalSteps}
          </p>
          <p className="text-sm font-semibold text-white">{session.name}</p>
        </div>
        <button onClick={() => setScreen("recover")} className="w-9 h-9 rounded-full flex items-center justify-center text-lg" style={{ background: "#1a1a1a" }}>✕</button>
      </div>

      {/* Visual */}
      <div className="flex-1 flex items-center justify-center py-6">
        {currentStep && <StepVisual step={currentStep} />}
      </div>

      {/* Instructions */}
      <div className="px-6 pb-4 text-center">
        <h2 className="text-2xl font-black text-white mb-2">{currentStep?.name}</h2>
        <p className="text-base leading-relaxed" style={{ color: "#888888" }}>{currentStep?.instruction}</p>
        {currentStep?.reps && (
          <p className="text-xs mt-2 font-mono" style={{ color: "#555555" }}>{currentStep.reps} reps</p>
        )}
      </div>

      {/* Timer */}
      <div className="text-center pb-6">
        <span className="text-[80px] font-black text-white leading-none">{displayTime}</span>
      </div>

      {/* Pause */}
      <div className="flex justify-center pb-10">
        <button
          onClick={() => setPaused(p => !p)}
          className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
          style={{ background: "#1a1a1a" }}
        >
          {paused ? "▶" : "⏸"}
        </button>
      </div>
    </div>
  );
}
