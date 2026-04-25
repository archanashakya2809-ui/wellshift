"use client";
import { useState, useRef } from "react";
import { useApp } from "@/lib/AppContext";

const Logo = () => (
  <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl"
    style={{ background: "linear-gradient(135deg, #00C9A7, #3DFF6E)" }}>
    <span className="text-black">W</span>
  </div>
);

/** Reusable form field with visible focus/filled state */
function FormField({
  label, value, onChange, type = "text", placeholder, required = true, autoFocus = false,
}: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string; required?: boolean; autoFocus?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;
  const inputRef = useRef<HTMLInputElement>(null);

  const borderColor = focused ? "#3DFF6E" : filled ? "#444" : "#2a2a2a";
  const labelColor = focused ? "#3DFF6E" : filled ? "#888" : "#555";

  return (
    <div>
      <label
        className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2 transition-colors"
        style={{ color: labelColor }}
        onClick={() => inputRef.current?.focus()}
      >
        {label}
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          value={value}
          onChange={e => onChange(e.target.value)}
          type={type}
          placeholder={placeholder}
          required={required}
          autoFocus={autoFocus}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full px-4 py-3.5 rounded-xl text-white text-base outline-none transition-all"
          style={{
            background: focused ? "#131313" : "#0f0f0f",
            border: `1.5px solid ${borderColor}`,
            boxShadow: focused ? `0 0 0 3px rgba(61,255,110,0.12)` : "none",
            caretColor: "#3DFF6E",
          }}
        />
        {/* Filled indicator dot */}
        {filled && !focused && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full" style={{ background: "#3DFF6E" }} />
        )}
      </div>
    </div>
  );
}

export function SignUpScreen() {
  const { setScreen, login } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit = name.trim() && email.trim() && password.length >= 6;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    // Simulate brief async (gives UI feedback)
    setTimeout(() => { login(name.trim(), email.trim()); }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative" style={{ background: "#0A0A0A" }}>
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,201,167,0.12) 0%, transparent 70%)" }} />
      <button onClick={() => setScreen("landing")}
        className="absolute top-6 left-6 text-sm flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
        style={{ color: "#888888" }}>
        ← Back
      </button>

      <div className="w-full max-w-sm animate-fade-up">
        <div className="rounded-2xl p-8 flex flex-col gap-6" style={{ background: "#161616", border: "1px solid #222" }}>
          <div className="flex justify-center"><Logo /></div>
          <div className="text-center">
            <h1 className="text-3xl font-black text-white mb-2">Create your space</h1>
            <p style={{ color: "#888888" }}>30 seconds. Your body will thank you.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <FormField label="Name" value={name} onChange={setName} placeholder="Archana" autoFocus />
            <FormField label="Email" value={email} onChange={setEmail} type="email" placeholder="you@company.com" />
            <FormField label="Password" value={password} onChange={setPassword} type="password" placeholder="Min 6 characters" />

            {password && password.length < 6 && (
              <p className="text-xs" style={{ color: "#FF4B00" }}>Password must be at least 6 characters</p>
            )}

            <button
              type="submit"
              disabled={!canSubmit || loading}
              className="w-full py-4 rounded-full font-bold text-base mt-2 transition-all min-h-[56px]"
              style={{
                background: canSubmit ? "#3DFF6E" : "#1a1a1a",
                color: canSubmit ? "#000" : "#444",
                cursor: canSubmit ? "pointer" : "not-allowed",
                border: canSubmit ? "none" : "1px solid #2a2a2a",
                transform: loading ? "scale(0.98)" : undefined,
              }}
            >
              {loading ? "Creating…" : "Create account →"}
            </button>
          </form>

          <p className="text-center text-sm" style={{ color: "#888888" }}>
            Already have an account?{" "}
            <button onClick={() => setScreen("signin")}
              className="font-semibold hover:text-[#3DFF6E] transition-colors" style={{ color: "#fff" }}>
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export function SignInScreen() {
  const { setScreen, login } = useApp();
  const [email, setEmail] = useState("archana@wellshift.app");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);

  const canSubmit = email.trim() && password.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    const name = email.split("@")[0];
    setTimeout(() => {
      login(name.charAt(0).toUpperCase() + name.slice(1), email.trim());
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative" style={{ background: "#0A0A0A" }}>
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(41,121,255,0.10) 0%, transparent 70%)" }} />
      <button onClick={() => setScreen("landing")}
        className="absolute top-6 left-6 text-sm flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
        style={{ color: "#888888" }}>
        ← Back
      </button>

      <div className="w-full max-w-sm animate-fade-up">
        <div className="rounded-2xl p-8 flex flex-col gap-6" style={{ background: "#161616", border: "1px solid #222" }}>
          <div className="flex justify-center"><Logo /></div>
          <div className="text-center">
            <h1 className="text-3xl font-black text-white mb-2">Welcome back</h1>
            <p style={{ color: "#888888" }}>Your streak is waiting.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <FormField label="Email" value={email} onChange={setEmail} type="email" autoFocus />
            <FormField label="Password" value={password} onChange={setPassword} type="password" />

            <button
              type="submit"
              disabled={!canSubmit || loading}
              className="w-full py-4 rounded-full font-bold text-base mt-2 transition-all min-h-[56px]"
              style={{
                background: canSubmit ? "#3DFF6E" : "#1a1a1a",
                color: canSubmit ? "#000" : "#444",
                cursor: canSubmit ? "pointer" : "not-allowed",
                border: canSubmit ? "none" : "1px solid #2a2a2a",
                transform: loading ? "scale(0.98)" : undefined,
              }}
            >
              {loading ? "Signing in…" : "Sign in →"}
            </button>
          </form>

          <p className="text-center text-sm" style={{ color: "#888888" }}>
            New to WellShift?{" "}
            <button onClick={() => setScreen("signup")}
              className="font-semibold hover:text-[#3DFF6E] transition-colors" style={{ color: "#fff" }}>
              Create account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
