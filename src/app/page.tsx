"use client";

import { AppProvider, useApp } from "@/lib/AppContext";
import LandingPage from "@/components/LandingPage";
import { SignUpScreen, SignInScreen } from "@/components/AuthScreens";
import OnboardingFlow from "@/components/OnboardingFlow";
import HomeScreen from "@/components/HomeScreen";
import RecoverScreen from "@/components/RecoverScreen";
import SessionPlayer from "@/components/SessionPlayer";
import ProgressScreen from "@/components/ProgressScreen";
import CoachScreen from "@/components/CoachScreen";
import ProfileScreen from "@/components/ProfileScreen";
import BottomNav from "@/components/BottomNav";

const APP_SCREENS = ["home", "recover", "progress", "coach", "profile"];

const SIDEBAR_ITEMS = [
  { id: "home",     icon: "⌂",  emoji: "🏠", label: "Home" },
  { id: "recover",  icon: "♡",  emoji: "💗", label: "Recover" },
  { id: "progress", icon: "↗",  emoji: "📈", label: "Progress" },
  { id: "coach",    icon: "✦",  emoji: "💬", label: "Coach" },
  { id: "profile",  icon: "◎",  emoji: "👤", label: "Profile" },
];

const PAGE_TITLES: Record<string, { title: string; sub: string }> = {
  home:     { title: "Dashboard",  sub: "Your recovery at a glance" },
  recover:  { title: "Recover",    sub: "Pick a session — most under 90 seconds" },
  progress: { title: "Progress",   sub: "Proof your body is changing" },
  coach:    { title: "Sage",       sub: "AI coach · specific protocols · no fluff" },
  profile:  { title: "Profile",    sub: "Your account and achievements" },
};

function DesktopSidebar({ activeScreen }: { activeScreen: string }) {
  const { screen, setScreen, user, logout } = useApp();
  void screen;

  return (
    <aside
      className="hidden lg:flex flex-col flex-shrink-0 min-h-screen sticky top-0 overflow-y-auto"
      style={{
        width: "var(--sidebar-w)",
        background: "var(--surface-1)",
        borderRight: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center font-black text-black text-sm flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #3DFF6E, #00C851)" }}
        >W</div>
        <span className="text-white font-bold text-base tracking-tight">WellShift</span>
      </div>

      {/* User mini card */}
      <div className="px-4 pt-5 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl" style={{ background: "var(--surface-3)" }}>
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #00C9A7, #2979FF)", color: "#fff" }}
          >
            {user.name?.charAt(0)?.toUpperCase() ?? "?"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-white font-semibold text-sm leading-tight truncate">{user.name || "User"}</p>
            <p className="text-[11px] leading-tight mt-0.5 truncate" style={{ color: "#555" }}>
              {user.currentStreak > 0 ? `🔥 ${user.currentStreak}-day streak` : "Start your streak"}
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
        <p className="ws-label px-2 mb-3">Navigation</p>
        {SIDEBAR_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => setScreen(item.id)}
            className={`sidebar-nav-item ${activeScreen === item.id ? "active" : ""}`}
          >
            <span className="nav-icon">{item.emoji}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 pb-5" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="pt-4 flex flex-col gap-0.5">
          <button
            className="sidebar-nav-item text-left"
            style={{ color: "#444" }}
          >
            <span className="nav-icon">⚙</span> Settings
          </button>
          <button
            onClick={logout}
            className="sidebar-nav-item text-left"
            style={{ color: "#444" }}
          >
            <span className="nav-icon">↩</span> Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}

function TopBar({ activeScreen }: { activeScreen: string }) {
  const { user } = useApp();
  const meta = PAGE_TITLES[activeScreen] ?? PAGE_TITLES.home;

  return (
    <div
      className="hidden lg:flex items-center justify-between px-8 h-16 flex-shrink-0 sticky top-0 z-30"
      style={{
        background: "rgba(10,10,10,0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <div>
        <h1 className="text-white font-bold text-lg leading-tight">{meta.title}</h1>
        <p className="text-[11px] leading-tight mt-0.5" style={{ color: "#555" }}>{meta.sub}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Wellness badge */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold"
          style={{ background: "var(--surface-3)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <span className="text-base">🔥</span>
          <span className="text-white">{user.currentStreak}</span>
          <span style={{ color: "#555" }}>streak</span>
        </div>

        {/* Wellness score dot */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold"
          style={{ background: "rgba(61,255,110,0.08)", border: "1px solid rgba(61,255,110,0.2)" }}
        >
          <span style={{ color: "#3DFF6E" }}>◉</span>
          <span className="text-white">{user.wellnessScore}</span>
          <span style={{ color: "#3DFF6E80" }}>/ 100</span>
        </div>
      </div>
    </div>
  );
}

function AppShell() {
  const { screen, user } = useApp();

  if (screen.startsWith("session:")) {
    return <SessionPlayer sessionId={screen.replace("session:", "")} />;
  }

  if (!user.isLoggedIn) {
    if (screen === "signup") return <SignUpScreen />;
    if (screen === "signin") return <SignInScreen />;
    return <LandingPage />;
  }

  if (!user.onboardingComplete) return <OnboardingFlow />;

  const activeScreen = APP_SCREENS.includes(screen) ? screen : "home";

  return (
    <div className="flex min-h-screen" style={{ background: "var(--surface-0)" }}>
      <DesktopSidebar activeScreen={activeScreen} />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar activeScreen={activeScreen} />

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto">
          {/* Inner container with consistent max-width and padding */}
          <div className="max-w-5xl mx-auto px-6 lg:px-8 py-8">
            {activeScreen === "home"     && <HomeScreen />}
            {activeScreen === "recover"  && <RecoverScreen />}
            {activeScreen === "progress" && <ProgressScreen />}
            {activeScreen === "coach"    && <CoachScreen />}
            {activeScreen === "profile"  && <ProfileScreen />}
          </div>
        </main>
      </div>

      <div className="lg:hidden">
        <BottomNav />
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
