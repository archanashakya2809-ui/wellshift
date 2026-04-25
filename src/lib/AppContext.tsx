"use client";
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type PainArea = "Neck" | "Back" | "Eyes" | "Wrists" | "Head" | "Hips";
export type Focus = "Energy" | "Focus" | "Pain" | "Stress" | "Sleep";
export type JobType = "Engineer" | "Designer" | "Manager" | "Support" | "Student" | "Other";
export type WorkSetup = "Home" | "Office" | "Hybrid" | "Café" | "Travel";

export interface CompletedSession {
  sessionId: string;
  completedAt: string; // ISO string
  durationSeconds: number;
}

export interface UserState {
  name: string;
  email: string;
  isLoggedIn: boolean;
  onboardingComplete: boolean;
  jobType: JobType | null;
  workSetup: WorkSetup | null;
  painAreas: PainArea[];
  primaryFocus: Focus | null;
  currentStreak: number;
  longestStreak: number;
  totalMinutes: number;
  streakFreezes: number;
  wellnessScore: number;
  completedSessions: CompletedSession[];
  lastSessionDate: string | null;
}

const DEFAULT_STATE: UserState = {
  name: "",
  email: "",
  isLoggedIn: false,
  onboardingComplete: false,
  jobType: null,
  workSetup: null,
  painAreas: [],
  primaryFocus: null,
  currentStreak: 0,
  longestStreak: 0,
  totalMinutes: 0,
  streakFreezes: 3,
  wellnessScore: 0,
  completedSessions: [],
  lastSessionDate: null,
};

interface AppContextType {
  user: UserState;
  screen: string;
  setScreen: (s: string) => void;
  login: (name: string, email: string) => void;
  logout: () => void;
  updateUser: (updates: Partial<UserState>) => void;
  completeSession: (sessionId: string, durationSeconds: number) => void;
  computeWellnessScore: (u: UserState) => number;
}

const AppContext = createContext<AppContextType | null>(null);

function computeWellnessScore(u: UserState): number {
  const streakScore = Math.min(u.currentStreak * 5, 20);
  const sessionScore = Math.min(u.completedSessions.length * 3, 30);
  const today = new Date().toDateString();
  const recentScore = u.lastSessionDate === today ? 50 : Math.max(0, 50 - 10);
  return Math.min(100, Math.round(streakScore + sessionScore + recentScore));
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserRaw] = useState<UserState>(DEFAULT_STATE);
  const [screen, setScreen] = useState("landing");
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage after mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("wellshift_user");
      if (stored) {
        const parsed = JSON.parse(stored) as UserState;
        setUserRaw(parsed);
        if (parsed.isLoggedIn) {
          setScreen(parsed.onboardingComplete ? "home" : "onboarding");
        }
      }
    } catch { /* ignore */ }
    setHydrated(true);
  }, []);

  const setUser = useCallback((updater: (prev: UserState) => UserState) => {
    setUserRaw(prev => {
      const next = updater(prev);
      localStorage.setItem("wellshift_user", JSON.stringify(next));
      return next;
    });
  }, []);

  const updateUser = useCallback((updates: Partial<UserState>) => {
    setUser(prev => ({ ...prev, ...updates }));
  }, [setUser]);

  const login = useCallback((name: string, email: string) => {
    setUser(prev => ({ ...prev, name, email, isLoggedIn: true }));
    setScreen(user.onboardingComplete ? "home" : "onboarding");
  }, [setUser, user.onboardingComplete]);

  const logout = useCallback(() => {
    setUser(() => DEFAULT_STATE);
    setScreen("landing");
  }, [setUser]);

  const completeSession = useCallback((sessionId: string, durationSeconds: number) => {
    setUser(prev => {
      const today = new Date().toDateString();
      const isNewDay = prev.lastSessionDate !== today;
      const newStreak = isNewDay ? prev.currentStreak + 1 : prev.currentStreak;
      const newLongest = Math.max(newStreak, prev.longestStreak);
      const newCompleted = [
        ...prev.completedSessions,
        { sessionId, completedAt: new Date().toISOString(), durationSeconds }
      ];
      const next: UserState = {
        ...prev,
        currentStreak: newStreak,
        longestStreak: newLongest,
        lastSessionDate: today,
        completedSessions: newCompleted,
        totalMinutes: prev.totalMinutes + Math.floor(durationSeconds / 60),
      };
      next.wellnessScore = computeWellnessScore(next);
      return next;
    });
  }, [setUser]);

  if (!hydrated) return null;

  return (
    <AppContext.Provider value={{ user, screen, setScreen, login, logout, updateUser, completeSession, computeWellnessScore }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
