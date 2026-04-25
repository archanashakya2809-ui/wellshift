export interface SessionStep {
  name: string;
  instruction: string;
  duration: number; // seconds
  reps?: number;
  visual?: "snowflake" | "circles" | "mountain" | "breathe";
  countUp?: boolean;
}

export interface Session {
  id: string;
  name: string;
  duration: string; // display
  durationSeconds: number;
  category: string;
  description: string;
  badge: string;
  badgeColor: string;
  gradient: string;
  steps: SessionStep[];
}

export const SESSIONS: Session[] = [
  {
    id: "neck-reset",
    name: "Quick Neck Reset",
    duration: "45S",
    durationSeconds: 45,
    category: "Neck",
    description: "Release tech neck tension. Activates deep cervical flexors.",
    badge: "45S",
    badgeColor: "#FF4B00",
    gradient: "from-[#1a0505] to-[#0A0A0A]",
    steps: [
      { name: "Chin Tucks", instruction: "Gently pull chin back — make a double chin. Hold 3 seconds. This activates deep cervical flexors.", duration: 20, reps: 5, visual: "breathe" },
      { name: "Neck Side Stretch", instruction: "Tilt head to right, hold 10 sec. Switch sides. Feel the scalene muscles lengthen.", duration: 25 },
    ],
  },
  {
    id: "eye-reset",
    name: "Eye Horizon Reset",
    duration: "25S",
    durationSeconds: 45,
    category: "Eyes",
    description: "20-20-20 rule. Look 20 feet away for 20 seconds.",
    badge: "25S",
    badgeColor: "#2979FF",
    gradient: "from-[#050a1a] to-[#0A0A0A]",
    steps: [
      { name: "Distance Gaze", instruction: "Look out a window or at the farthest point in your room. Soften your eyes.", duration: 20, visual: "mountain" },
      { name: "Conscious Blinks", instruction: "Blink 10 times slowly. Replenish your tear film.", duration: 10, reps: 10, visual: "mountain" },
    ],
  },
  {
    id: "physio-sigh",
    name: "Physiological Sigh",
    duration: "30S",
    durationSeconds: 30,
    category: "Breath",
    description: "Fastest stress reduction known. Double inhale, long exhale.",
    badge: "30S",
    badgeColor: "#2979FF",
    gradient: "from-[#051018] to-[#0A0A0A]",
    steps: [
      { name: "Double Inhale", instruction: "Inhale fully through the nose. At the top, sniff in a second small breath to fully inflate the lungs.", duration: 5, visual: "breathe" },
      { name: "Long Exhale", instruction: "Now exhale everything slowly through the mouth. Feel your nervous system shift. Repeat 3–5×.", duration: 25, visual: "breathe" },
    ],
  },
  {
    id: "box-breathing",
    name: "Box Breathing Focus",
    duration: "4 MIN",
    durationSeconds: 240,
    category: "Breath",
    description: "Navy SEAL focus protocol. Equal 4-count in, hold, out, hold.",
    badge: "4 MIN",
    badgeColor: "#2979FF",
    gradient: "from-[#050a1a] to-[#0A0A0A]",
    steps: [
      { name: "Inhale", instruction: "Breathe in slowly through the nose for 4 counts.", duration: 4, visual: "circles" },
      { name: "Hold", instruction: "Hold the breath at the top. Steady.", duration: 4, visual: "circles" },
      { name: "Exhale", instruction: "Exhale through the mouth for 4 counts.", duration: 4, visual: "circles" },
      { name: "Hold", instruction: "Hold empty. Repeat for 4 minutes.", duration: 228, visual: "circles" },
    ],
  },
  {
    id: "cold-breath",
    name: "Cold Breath Power",
    duration: "3 MIN",
    durationSeconds: 180,
    category: "Breath",
    description: "Wim Hof method. 30 power breaths. Activates immune system in 3 minutes.",
    badge: "3 MIN",
    badgeColor: "#2979FF",
    gradient: "from-[#020814] to-[#0d1b2a]",
    steps: [
      { name: "Power Breaths", instruction: "30 fast deep breaths. Inhale fully through nose, exhale fully through mouth.", duration: 60, reps: 30, visual: "snowflake" },
      { name: "Retention Hold", instruction: "After breath 30, exhale completely and hold. Stay calm, count up.", duration: 30, countUp: true, visual: "circles" },
      { name: "Recovery Breath", instruction: "Deep inhale, hold 15 sec. Feel the oxygen flood your brain.", duration: 60, visual: "circles" },
    ],
  },
  {
    id: "wrist-liberation",
    name: "Wrist Liberation",
    duration: "2 MIN",
    durationSeconds: 120,
    category: "Wrist",
    description: "Prevent carpal tunnel. Full flexor and extensor release.",
    badge: "2 MIN",
    badgeColor: "#FF4B00",
    gradient: "from-[#1a0800] to-[#0A0A0A]",
    steps: [
      { name: "Prayer Stretch", instruction: "Press palms together in prayer position. Hold. Reverse — backs of hands together, push down.", duration: 40 },
      { name: "Wrist Circles", instruction: "Interlace fingers, make large slow circles both directions.", duration: 40 },
      { name: "Finger Spread", instruction: "Spread fingers wide, hold 3 sec, then squeeze fist. Repeat.", duration: 40, reps: 10 },
    ],
  },
  {
    id: "back-freedom",
    name: "Back Freedom Walk",
    duration: "1 MIN",
    durationSeconds: 60,
    category: "Back",
    description: "Decompress lumbar discs. Reverses gluteal amnesia.",
    badge: "1 MIN",
    badgeColor: "#B71C1C",
    gradient: "from-[#150005] to-[#0A0A0A]",
    steps: [
      { name: "Stand Tall", instruction: "Stand up. Feel your feet flat on the floor. Roll shoulders back.", duration: 10 },
      { name: "Cat-Cow Standing", instruction: "Hands on knees. Arch your back deeply on inhale, round on exhale.", duration: 25, reps: 8 },
      { name: "Hip Circles", instruction: "Hands on hips. Draw slow large circles each direction.", duration: 25 },
    ],
  },
  {
    id: "morning-activation",
    name: "Morning Body Activation",
    duration: "3 MIN",
    durationSeconds: 180,
    category: "Energy",
    description: "Wake your spine before sitting. Predicts better posture all day.",
    badge: "3 MIN",
    badgeColor: "#F57F17",
    gradient: "from-[#1a1000] to-[#0A0A0A]",
    steps: [
      { name: "Sun Breath", instruction: "Stand, inhale arms overhead, exhale forward fold. 5 reps.", duration: 30, reps: 5 },
      { name: "Hip Circles", instruction: "Hands on hips. Large slow circles each direction.", duration: 20 },
      { name: "Shoulder Wake-Up", instruction: "Big shoulder rolls forward and backward.", duration: 20 },
      { name: "Wrist Prep", instruction: "Hands out, circles both directions. Prayer hold 10s.", duration: 20 },
      { name: "Activation Breath", instruction: "5 big power breaths through nose. Oxygenate before first task.", duration: 30, reps: 5, visual: "breathe" },
    ],
  },
  {
    id: "evening-wind-down",
    name: "Evening Wind-Down",
    duration: "5 MIN",
    durationSeconds: 300,
    category: "Recovery",
    description: "The boundary between work and rest. Critical for preventing burnout.",
    badge: "5 MIN",
    badgeColor: "#00695C",
    gradient: "from-[#031210] to-[#0A0A0A]",
    steps: [
      { name: "Work Release Exhale", instruction: "Long sighing exhale through mouth × 5. Signal your nervous system to end stress state.", duration: 30, visual: "breathe" },
      { name: "Chest Opener", instruction: "Interlace hands behind back, open chest wide. Hold 30 sec × 2.", duration: 60 },
      { name: "Spinal Twist", instruction: "Seated twist each side — releases thoracolumbar fascia.", duration: 60 },
      { name: "4-7-8 Breathing", instruction: "Inhale 4 sec, hold 7, exhale 8. 3 rounds. Strongest parasympathetic activation.", duration: 57, visual: "circles" },
    ],
  },
  {
    id: "stress-reset",
    name: "Stress Emergency Reset",
    duration: "30S",
    durationSeconds: 30,
    category: "Energy",
    description: "Acute stress override. For the moment before a hard meeting.",
    badge: "30S",
    badgeColor: "#FF4B00",
    gradient: "from-[#180000] to-[#0A0A0A]",
    steps: [
      { name: "Physiological Sigh", instruction: "Double inhale through nose (sniff at top), then one very long exhale through mouth.", duration: 15, visual: "breathe" },
      { name: "Reset", instruction: "Repeat once more. You've activated your vagus nerve. You're calm.", duration: 15, visual: "breathe" },
    ],
  },
];

export const SESSION_MAP = Object.fromEntries(SESSIONS.map(s => [s.id, s]));
