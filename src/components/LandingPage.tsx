"use client";
import { useState } from "react";
import { useApp } from "@/lib/AppContext";

const Logo = () => (
  <div className="flex items-center gap-2.5 flex-shrink-0">
    <div className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-black text-base"
      style={{ background: "linear-gradient(135deg, #3DFF6E, #00C851)" }}>W</div>
    <span className="text-white font-bold text-lg tracking-tight hidden sm:inline">WellShift</span>
  </div>
);

function MobileMenuOverlay({ open, onClose, onNav }: { open: boolean; onClose: () => void; onNav: (s: string) => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      {/* Drawer */}
      <div className="relative w-72 max-w-full h-full flex flex-col py-10 px-6 z-10"
        style={{ background: "#111", borderRight: "1px solid #222" }}>
        <Logo />
        <nav className="flex flex-col gap-1 mt-10">
          {[
            ["Features", "features"],
            ["Sessions", "sessions"],
            ["Science", "science"],
            ["Pricing", "pricing"],
          ].map(([label, target]) => (
            <button key={target} onClick={() => { onNav(target); onClose(); }}
              className="text-left px-4 py-3 rounded-xl text-white font-medium hover:bg-white/5 transition-colors">
              {label}
            </button>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-3">
          <button onClick={() => { onNav("signin"); onClose(); }}
            className="w-full py-3 text-white text-center rounded-xl border border-white/20 hover:bg-white/5 transition-colors font-medium">
            Sign in
          </button>
          <button onClick={() => { onNav("signup"); onClose(); }}
            className="w-full py-3 text-black text-center rounded-xl font-bold hover:brightness-110 transition-all"
            style={{ background: "#3DFF6E" }}>
            Get started
          </button>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const { setScreen } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (target: string) => {
    if (target === "signup" || target === "signin") {
      setScreen(target);
    } else {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0A0A0A" }}>
      <MobileMenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} onNav={handleNav} />

      {/* ── NAVBAR ── */}
      <header className="sticky top-0 z-40 w-full" style={{ background: "rgba(10,10,10,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          <Logo />

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-8">
            {["Features", "Sessions", "Science", "Pricing"].map(item => (
              <button key={item} onClick={() => handleNav(item.toLowerCase())}
                className="text-sm font-medium transition-colors hover:text-white"
                style={{ color: "#888888" }}>
                {item}
              </button>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => setScreen("signin")}
              className="text-sm font-medium transition-colors hover:text-white px-3 py-2"
              style={{ color: "#888888" }}>
              Sign in
            </button>
            <button onClick={() => setScreen("signup")}
              className="text-sm font-bold px-5 py-2.5 rounded-full transition-all hover:brightness-110 hover:scale-105 text-black"
              style={{ background: "#3DFF6E" }}>
              Get started
            </button>
          </div>

          {/* Hamburger (mobile + tablet) */}
          <button onClick={() => setMenuOpen(true)} className="md:hidden p-2 rounded-lg" style={{ color: "#888" }}
            aria-label="Open menu">
            <svg width="22" height="18" viewBox="0 0 22 18" fill="none">
              <rect x="0" y="0" width="22" height="2.5" rx="1.25" fill="currentColor" />
              <rect x="0" y="7.75" width="16" height="2.5" rx="1.25" fill="currentColor" />
              <rect x="0" y="15.5" width="22" height="2.5" rx="1.25" fill="currentColor" />
            </svg>
          </button>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="flex-1 flex items-center min-h-[90vh] relative overflow-hidden">
        {/* Ambient glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, #3DFF6E 0%, transparent 70%)", filter: "blur(80px)" }} />
          <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #2979FF 0%, transparent 70%)", filter: "blur(80px)" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left column — copy */}
            <div>
              <p className="text-xs font-bold tracking-[0.3em] uppercase mb-6 animate-fade-up"
                style={{ color: "#3DFF6E" }}>
                Occupational Health · Recovery · 2026
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.93] tracking-tight mb-6 animate-fade-up delay-100">
                <span className="text-white block">Your body wasn&apos;t</span>
                <span className="italic" style={{ color: "#FFD700" }}>designed </span>
                <span className="text-white">for this desk.</span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl max-w-lg mb-8 leading-relaxed animate-fade-up delay-200"
                style={{ color: "#888888" }}>
                WellShift is the recovery layer for modern workers. AI-personalized micro-sessions,
                45 seconds to 3 minutes, triggered by the way you actually work.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start animate-fade-up delay-300">
                <button onClick={() => setScreen("signup")}
                  className="w-full sm:w-auto text-black font-bold text-base sm:text-lg px-8 py-4 rounded-full transition-all hover:brightness-110 hover:scale-105 min-h-[52px]"
                  style={{ background: "#3DFF6E" }}>
                  Start your streak →
                </button>
                <button className="w-full sm:w-auto text-white text-base sm:text-lg min-h-[52px] hover:opacity-70 transition-opacity flex items-center justify-center gap-2">
                  <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-xs flex-shrink-0">▶</span>
                  Watch the science
                </button>
              </div>
            </div>

            {/* Right column — animated circle (hidden on very small screens) */}
            <div className="hidden sm:flex justify-center items-center animate-fade-in delay-400">
              <div className="relative w-64 h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 animate-float">
                <div className="absolute inset-0 rounded-full animate-breathe opacity-20"
                  style={{ background: "radial-gradient(circle, #3DFF6E, transparent)" }} />
                <div className="absolute inset-8 rounded-full animate-breathe opacity-30 delay-300"
                  style={{ background: "radial-gradient(circle, #2979FF, transparent)", animationDelay: "1s" }} />
                <div className="absolute inset-12 rounded-full border-2 flex items-center justify-center flex-col gap-2"
                  style={{ borderColor: "rgba(61,255,110,0.3)", background: "rgba(61,255,110,0.05)" }}>
                  <span className="text-3xl">🌿</span>
                  <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#3DFF6E" }}>Breathe</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="border-y" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-3 gap-4 sm:gap-8">
          {[
            { num: "27kg", label: "Force on neck at 60° tilt" },
            { num: "5–7", label: "Blinks/min on screens" },
            { num: "54%", label: "Glute drop after 90min sitting" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 text-center">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">{stat.num}</span>
              <span className="text-xs sm:text-sm leading-snug" style={{ color: "#555555" }}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURES BENTO ── */}
      <section id="features" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-10 leading-tight animate-fade-up">
            <span className="text-white">Built for the moment </span>
            <span style={{ color: "#3DFF6E" }}>between meetings.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Large Cold Breath card */}
            <div className="md:row-span-2 rounded-2xl p-8 sm:p-10 flex flex-col gap-5 cursor-pointer hover:scale-[1.015] transition-transform"
              style={{ background: "#0d1b2a", minHeight: 280 }}
              onClick={() => setScreen("signup")}>
              <span className="text-5xl sm:text-6xl">❄️</span>
              <h3 className="text-3xl sm:text-4xl font-black text-white">Cold Breath</h3>
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: "#888888" }}>
                Wim Hof method. 30 power breaths. Activates immune system in 3 minutes.
              </p>
              <div className="mt-auto">
                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#2979FF" }}>3 min · Energy</span>
              </div>
            </div>
            {/* 3 smaller cards */}
            {[
              { icon: "👁️", title: "Eye Reset", desc: "20-20-20 rule. Save your vision in 25 seconds." },
              { icon: "🌬️", title: "Breath Sigh", desc: "Fastest stress reduction known. 30 seconds to calm." },
              { icon: "🔥", title: "Streak System", desc: "Snapchat-style streaks. Daily recovery, made unmissable." },
            ].map((card, i) => (
              <div key={i} className="rounded-2xl p-6 sm:p-7 flex flex-col gap-3 cursor-pointer hover:scale-[1.02] transition-transform"
                style={{ background: "#1a1a1a" }}
                onClick={() => setScreen("signup")}>
                <span className="text-3xl sm:text-4xl">{card.icon}</span>
                <h4 className="text-lg sm:text-xl font-bold text-white">{card.title}</h4>
                <p className="text-sm sm:text-base" style={{ color: "#888888" }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SESSIONS SECTION ── */}
      <section id="sessions" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
              <span className="text-white">12 micro-sessions.</span><br />
              <span style={{ color: "#555555" }}>None longer than 5 minutes.</span>
            </h2>
            <button onClick={() => setScreen("signup")}
              className="self-start lg:self-auto text-sm font-bold px-5 py-3 rounded-full border transition-colors hover:bg-white hover:text-black"
              style={{ borderColor: "rgba(255,255,255,0.2)", color: "white" }}>
              View all sessions →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[
              { icon: "⚡", name: "Quick Neck Reset", time: "45s", cat: "Neck", grad: "from-[#1a0505]" },
              { icon: "❄️", name: "Cold Breath Power", time: "3 min", cat: "Breath", grad: "from-[#020814]" },
              { icon: "👁️", name: "Eye Horizon Reset", time: "25s", cat: "Eyes", grad: "from-[#050a1a]" },
              { icon: "🌬️", name: "Physiological Sigh", time: "30s", cat: "Breath", grad: "from-[#050a1a]" },
              { icon: "🤲", name: "Wrist Liberation", time: "2 min", cat: "Wrist", grad: "from-[#1a0800]" },
              { icon: "💪", name: "Back Freedom", time: "1 min", cat: "Back", grad: "from-[#150005]" },
              { icon: "🌙", name: "Evening Wind-Down", time: "5 min", cat: "Recovery", grad: "from-[#031210]" },
              { icon: "☀️", name: "Morning Activation", time: "3 min", cat: "Energy", grad: "from-[#1a1000]" },
            ].map((s, i) => (
              <button key={i} onClick={() => setScreen("signup")}
                className={`rounded-2xl p-5 sm:p-6 text-left flex flex-col gap-3 hover:scale-[1.02] transition-all bg-gradient-to-b ${s.grad} to-[#0A0A0A]`}
                style={{ minHeight: 140 }}>
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <p className="text-sm font-bold text-white">{s.name}</p>
                  <p className="text-xs mt-1" style={{ color: "#555" }}>{s.time} · {s.cat}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCIENCE ── */}
      <section id="science" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: "rgba(255,255,255,0.06)", backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "32px 32px" }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center mb-12">Built on Real Science</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: "🦴", quote: "At 60° tilt, your head exerts 27kg of force on your cervical spine", src: "Journal of Surgical Technology International, 2014" },
              { icon: "💺", quote: "After 90 min sitting, glute activation drops 54% — increasing lumbar load", src: "Journal of Biomechanics, McGill Institute" },
              { icon: "👁️", quote: "Screen use drops blink rate from 20/min to 5/min — 3× faster tear evaporation", src: "American Optometric Association, 2023" },
            ].map((sc, i) => (
              <div key={i} className="rounded-2xl p-6 sm:p-8 flex flex-col gap-4" style={{ background: "#111", border: "1px solid rgba(255,255,255,0.06)" }}>
                <span className="text-3xl">{sc.icon}</span>
                <p className="text-base sm:text-lg font-medium italic leading-relaxed flex-1" style={{ color: "#ddd" }}>"{sc.quote}"</p>
                <div className="pt-4 border-t text-xs uppercase tracking-wider" style={{ borderColor: "#222", color: "#555" }}>{sc.src}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-center mb-12">Simple pricing.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                name: "Free", price: "$0", period: "/mo",
                features: ["3 sessions/day", "Basic streak", "5 exercises", "3 friends max"],
                cta: "Get started free", highlight: false,
              },
              {
                name: "Pro", price: "$9.99", period: "/mo",
                features: ["Unlimited sessions", "Cold Breath", "AI Coach chat", "Weekly AI report", "Full social", "Offline mode"],
                cta: "Start 7-day free trial", highlight: true,
              },
              {
                name: "Team", price: "$29", period: "/mo/10 users",
                features: ["HR dashboard", "Team leaderboards", "Wellness reports", "Dept vs Dept battles"],
                cta: "Book a demo", highlight: false,
              },
            ].map((tier, i) => (
              <div key={i} className={`rounded-2xl p-6 sm:p-8 flex flex-col gap-5 ${tier.highlight ? "ring-2 ring-[#3DFF6E]/50 shadow-[0_0_40px_rgba(61,255,110,0.12)]" : ""}`}
                style={{ background: tier.highlight ? "linear-gradient(135deg, #0d1a0d, #111)" : "#111" }}>
                {tier.highlight && (
                  <div className="text-xs font-bold text-black text-center py-1 rounded-full" style={{ background: "#3DFF6E" }}>⭐ Most Popular</div>
                )}
                <div>
                  <h3 className="text-xl font-black text-white mb-1">{tier.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">{tier.price}</span>
                    <span className="text-sm" style={{ color: "#555" }}>{tier.period}</span>
                  </div>
                </div>
                <ul className="flex flex-col gap-3 flex-1">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-sm" style={{ color: "#ccc" }}>
                      <span style={{ color: "#3DFF6E" }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => setScreen("signup")}
                  className="w-full py-3.5 rounded-full font-bold text-sm min-h-[48px] transition-all hover:brightness-110 hover:scale-[1.02]"
                  style={tier.highlight
                    ? { background: "#3DFF6E", color: "#000" }
                    : { background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}>
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
          <p className="text-center text-sm mt-8" style={{ color: "#555" }}>
            Enterprise? SSO + HRIS + custom content. <button onClick={() => setScreen("signup")} className="text-white underline underline-offset-2">Let&apos;s talk →</button>
          </p>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 border-t text-center" style={{ borderColor: "rgba(255,255,255,0.06)", background: "linear-gradient(180deg, #0A0A0A, #0d1a0d)" }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
            45 seconds could change your workday.
          </h2>
          <p className="text-base sm:text-lg mb-10" style={{ color: "#888888" }}>
            No app download required to try. Available on iOS, Android & Web.
          </p>
          <button onClick={() => setScreen("signup")}
            className="inline-block text-black font-black text-lg sm:text-xl px-10 sm:px-14 py-5 sm:py-6 rounded-full transition-all hover:brightness-110 hover:scale-105 min-h-[60px]"
            style={{ background: "#3DFF6E", boxShadow: "0 0 40px rgba(61,255,110,0.3)" }}>
            Feel Better Starting Today — It&apos;s Free
          </button>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t" style={{ borderColor: "rgba(255,255,255,0.06)", background: "#050505" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-14">
            <div className="col-span-2 sm:col-span-3 lg:col-span-1">
              <Logo />
              <p className="text-sm mt-4 leading-relaxed max-w-[200px]" style={{ color: "#555" }}>
                Feel better while you work.
              </p>
            </div>
            {[
              { title: "Product", links: ["Features", "Sessions", "AI Coach", "Teams", "Enterprise"] },
              { title: "Science", links: ["Research Library", "Pain Guide", "Burnout Protocol"] },
              { title: "Community", links: ["Leaderboard", "Team Battles", "Friend System"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
            ].map(col => (
              <div key={col.title}>
                <h5 className="text-white font-bold mb-4 text-sm">{col.title}</h5>
                <ul className="flex flex-col gap-3">
                  {col.links.map(l => (
                    <li key={l}><a href="#" className="text-sm transition-colors hover:text-white" style={{ color: "#555" }}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ borderColor: "rgba(255,255,255,0.06)", color: "#444" }}>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4">
              {["Privacy", "Terms", "GDPR", "HIPAA"].map(l => (
                <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
              ))}
            </div>
            <p className="text-center" style={{ color: "#333" }}>🌿 WellShift — © 2026</p>
            <div className="flex gap-4">
              {["LinkedIn", "Instagram", "X"].map(l => (
                <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
