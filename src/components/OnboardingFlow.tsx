"use client";
import { useState } from "react";
import { useApp, PainArea, Focus, JobType, WorkSetup } from "@/lib/AppContext";
import { SingleOptionGroup, MultiOptionGroup } from "@/components/OptionButton";

const STEPS = 4;

const JOB_OPTIONS: { value: JobType; label: string; icon: string }[] = [
  { value: "Engineer", label: "Engineer", icon: "💻" },
  { value: "Designer", label: "Designer", icon: "🎨" },
  { value: "Manager", label: "Manager", icon: "📋" },
  { value: "Support", label: "Support", icon: "🎧" },
  { value: "Student", label: "Student", icon: "📚" },
  { value: "Other", label: "Other", icon: "✦" },
];

const SETUP_OPTIONS: { value: WorkSetup; label: string; icon: string }[] = [
  { value: "Home", label: "Home", icon: "🏠" },
  { value: "Office", label: "Office", icon: "🏢" },
  { value: "Hybrid", label: "Hybrid", icon: "🔄" },
  { value: "Café", label: "Café", icon: "☕" },
  { value: "Travel", label: "Travel", icon: "✈️" },
];

const PAIN_OPTIONS: { value: PainArea; label: string; icon: string }[] = [
  { value: "Neck", label: "Neck", icon: "🦴" },
  { value: "Back", label: "Back", icon: "🪑" },
  { value: "Eyes", label: "Eyes", icon: "👁️" },
  { value: "Wrists", label: "Wrists", icon: "🤲" },
  { value: "Head", label: "Head", icon: "🧠" },
  { value: "Hips", label: "Hips", icon: "🦵" },
];

const FOCUS_OPTIONS: { value: Focus; label: string; icon: string }[] = [
  { value: "Energy", label: "Energy", icon: "⚡" },
  { value: "Focus", label: "Focus", icon: "🎯" },
  { value: "Pain", label: "Pain Relief", icon: "💊" },
  { value: "Stress", label: "Stress", icon: "😤" },
  { value: "Sleep", label: "Sleep", icon: "🌙" },
];

const STEP_META = [
  { heading: "What's your work setup?", sub: "We'll tailor sessions to your role." },
  { heading: "Where do you work?", sub: "Your environment shapes your recovery." },
  { heading: "Where do you feel tension?", sub: "Select everything that applies — be honest." },
  { heading: "What's your biggest challenge?", sub: "We'll prioritise sessions around this." },
];

export default function OnboardingFlow() {
  const { updateUser, setScreen } = useApp();
  const [step, setStep] = useState(0);
  const [jobType, setJobType] = useState<JobType | null>(null);
  const [workSetup, setWorkSetup] = useState<WorkSetup | null>(null);
  const [painAreas, setPainAreas] = useState<PainArea[]>([]);
  const [focus, setFocus] = useState<Focus | null>(null);

  const canContinue = [
    jobType !== null,
    workSetup !== null,
    painAreas.length > 0,
    focus !== null,
  ][step];

  const finish = () => {
    updateUser({ jobType, workSetup, painAreas, primaryFocus: focus, onboardingComplete: true });
    setScreen("home");
  };

  const handleNext = () => {
    if (step < STEPS - 1) setStep(s => s + 1);
    else finish();
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start px-5 sm:px-8 py-12 sm:py-16"
      style={{ background: "#0A0A0A" }}
    >
      {/* Progress bar (track + fill) */}
      <div className="w-full max-w-lg mb-10">
        <div className="flex items-center gap-2">
          {Array.from({ length: STEPS }).map((_, i) => (
            <div
              key={i}
              className="flex-1 h-1.5 rounded-full transition-all duration-500"
              style={{ background: i <= step ? "#3DFF6E" : "#222" }}
            />
          ))}
        </div>
        <p className="text-xs mt-3 font-medium" style={{ color: "#555" }}>
          Step {step + 1} of {STEPS}
        </p>
      </div>

      {/* Card */}
      <div className="w-full max-w-lg animate-fade-up">
        {/* Heading */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-2 leading-tight">
            {STEP_META[step].heading}
          </h2>
          <p className="text-sm sm:text-base" style={{ color: "#888888" }}>
            {STEP_META[step].sub}
          </p>
        </div>

        {/* Option grids */}
        {step === 0 && (
          <SingleOptionGroup
            options={JOB_OPTIONS}
            value={jobType}
            onChange={setJobType}
            columns={3}
          />
        )}

        {step === 1 && (
          <SingleOptionGroup
            options={SETUP_OPTIONS}
            value={workSetup}
            onChange={setWorkSetup}
            columns={3}
          />
        )}

        {step === 2 && (
          <>
            <MultiOptionGroup
              options={PAIN_OPTIONS}
              values={painAreas}
              onChange={setPainAreas}
              columns={3}
            />
            {painAreas.length > 0 && (
              <p className="text-xs mt-4 font-semibold" style={{ color: "#3DFF6E" }}>
                ✓ {painAreas.length} area{painAreas.length > 1 ? "s" : ""} selected
              </p>
            )}
          </>
        )}

        {step === 3 && (
          <SingleOptionGroup
            options={FOCUS_OPTIONS}
            value={focus}
            onChange={setFocus}
            columns={2}
          />
        )}

        {/* Navigation buttons */}
        <div className="flex flex-col gap-3 mt-10">
          <button
            onClick={handleNext}
            disabled={!canContinue}
            className="w-full py-4 rounded-full font-bold text-base sm:text-lg transition-all min-h-[56px]"
            style={{
              background: canContinue ? "#3DFF6E" : "#1a1a1a",
              color: canContinue ? "#000" : "#555",
              cursor: canContinue ? "pointer" : "not-allowed",
              border: canContinue ? "none" : "1px solid #2a2a2a",
              transform: canContinue ? undefined : undefined,
            }}
          >
            {step < STEPS - 1 ? "Continue →" : "Let's go →"}
          </button>

          {step > 0 && (
            <button
              onClick={() => setStep(s => s - 1)}
              className="w-full py-3 rounded-full text-sm font-medium transition-colors min-h-[48px]"
              style={{ color: "#555", background: "transparent" }}
            >
              ← Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
