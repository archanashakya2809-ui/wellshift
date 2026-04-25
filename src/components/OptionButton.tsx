/**
 * OptionButton — Reusable selectable option with full state management
 *
 * States: default | hover | focus | selected | disabled
 * Supports single-select and multi-select patterns.
 * Keyboard accessible (Space / Enter to toggle), ARIA labeled.
 */
"use client";

import React from "react";

export type OptionVariant = "pill" | "card" | "grid";

interface OptionButtonProps {
  label: string;
  selected: boolean;
  onToggle: () => void;
  /** Optional icon/emoji shown before label */
  icon?: string;
  /** Optional suffix shown on right when selected */
  showCheck?: boolean;
  disabled?: boolean;
  variant?: OptionVariant;
  /** Override accent colour (defaults to --ws-green) */
  accentColor?: string;
  /** Additional class names */
  className?: string;
}

const BASE = {
  display: "inline-flex" as const,
  alignItems: "center" as const,
  justifyContent: "center" as const,
  gap: 8,
  cursor: "pointer" as const,
  userSelect: "none" as const,
  WebkitTapHighlightColor: "transparent",
  transition: "background 0.18s ease, border-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease, transform 0.12s ease",
  outline: "none",
  border: "2px solid transparent",
  position: "relative" as const,
  minHeight: 48,
};

function stateStyles(selected: boolean, disabled: boolean, accentColor: string) {
  if (disabled) {
    return {
      background: "rgba(255,255,255,0.03)",
      borderColor: "rgba(255,255,255,0.06)",
      color: "#333",
      cursor: "not-allowed",
      opacity: 0.5,
    };
  }
  if (selected) {
    return {
      background: accentColor + "18",          // 10% tint
      borderColor: accentColor,
      color: "#fff",
      boxShadow: `0 0 0 1px ${accentColor}40, 0 4px 20px ${accentColor}22`,
    };
  }
  return {
    background: "#1a1a1a",
    borderColor: "#2e2e2e",
    color: "#aaa",
  };
}

export function OptionButton({
  label,
  selected,
  onToggle,
  icon,
  showCheck = true,
  disabled = false,
  variant = "grid",
  accentColor = "#3DFF6E",
  className = "",
}: OptionButtonProps) {
  const state = stateStyles(selected, disabled, accentColor);

  const shapeStyles: React.CSSProperties =
    variant === "pill"
      ? { borderRadius: 999, padding: "10px 20px", fontSize: 14, fontWeight: 600 }
      : variant === "card"
      ? { borderRadius: 16, padding: "16px 20px", fontSize: 15, fontWeight: 600, width: "100%", justifyContent: "flex-start" }
      : { borderRadius: 14, padding: "13px 16px", fontSize: 15, fontWeight: 600, width: "100%" };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (!disabled) onToggle();
    }
  };

  return (
    <button
      role="option"
      aria-selected={selected}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={() => !disabled && onToggle()}
      onKeyDown={handleKey}
      className={`option-btn ${selected ? "selected" : ""} ${className}`}
      style={{ ...BASE, ...state, ...shapeStyles }}
    >
      {icon && <span className="option-icon">{icon}</span>}

      <span style={{ flex: 1, textAlign: "left", lineHeight: 1.3 }}>{label}</span>

      {/* Checkmark — animate in when selected */}
      {showCheck && (
        <span
          aria-hidden="true"
          style={{
            width: 18,
            height: 18,
            borderRadius: "50%",
            border: `2px solid ${selected ? accentColor : "#333"}`,
            background: selected ? accentColor : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "all 0.18s ease",
            transform: selected ? "scale(1)" : "scale(0.8)",
            opacity: selected ? 1 : 0.4,
          }}
        >
          {selected && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M1 3.5L3.8 6.5L9 1" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      )}
    </button>
  );
}

/**
 * OptionGroup — Manages single-select state.
 * Pass value + onChange; it handles de-selection automatically.
 */
interface SingleOptionGroupProps<T extends string> {
  options: { value: T; label: string; icon?: string }[];
  value: T | null;
  onChange: (v: T) => void;
  columns?: number;
  variant?: OptionVariant;
  accentColor?: string;
  showCheck?: boolean;
}

export function SingleOptionGroup<T extends string>({
  options,
  value,
  onChange,
  columns = 3,
  variant = "grid",
  accentColor = "#3DFF6E",
  showCheck = true,
}: SingleOptionGroupProps<T>) {
  return (
    <div
      role="listbox"
      aria-multiselectable={false}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap: 12,
      }}
    >
      {options.map(opt => (
        <OptionButton
          key={opt.value}
          label={opt.label}
          icon={opt.icon}
          selected={value === opt.value}
          onToggle={() => onChange(opt.value)}
          variant={variant}
          accentColor={accentColor}
          showCheck={showCheck}
        />
      ))}
    </div>
  );
}

/**
 * MultiOptionGroup — Manages multi-select state.
 */
interface MultiOptionGroupProps<T extends string> {
  options: { value: T; label: string; icon?: string }[];
  values: T[];
  onChange: (v: T[]) => void;
  columns?: number;
  variant?: OptionVariant;
  accentColor?: string;
  showCheck?: boolean;
}

export function MultiOptionGroup<T extends string>({
  options,
  values,
  onChange,
  columns = 3,
  variant = "grid",
  accentColor = "#3DFF6E",
  showCheck = true,
}: MultiOptionGroupProps<T>) {
  const toggle = (v: T) =>
    onChange(values.includes(v) ? values.filter(x => x !== v) : [...values, v]);

  return (
    <div
      role="listbox"
      aria-multiselectable={true}
      className="flex flex-wrap gap-3"
      style={columns ? { display: "grid", gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: 12 } : {}}
    >
      {options.map(opt => (
        <OptionButton
          key={opt.value}
          label={opt.label}
          icon={opt.icon}
          selected={values.includes(opt.value)}
          onToggle={() => toggle(opt.value)}
          variant={variant}
          accentColor={accentColor}
          showCheck={showCheck}
        />
      ))}
    </div>
  );
}

/**
 * FilterPill — compact pill style for filter rows (no checkmark)
 */
interface FilterPillProps {
  label: string;
  active: boolean;
  onClick: () => void;
  accentColor?: string;
}

export function FilterPill({ label, active, onClick, accentColor = "#3DFF6E" }: FilterPillProps) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className="filter-pill"
      style={{
        ...BASE,
        borderRadius: 999,
        padding: "9px 18px",
        fontSize: 13,
        fontWeight: 600,
        flexShrink: 0,
        minHeight: 38,
        background: active ? accentColor : "transparent",
        color: active ? "#000" : "#888",
        border: `1.5px solid ${active ? accentColor : "#2e2e2e"}`,
        boxShadow: active ? `0 0 12px ${accentColor}44` : "none",
      }}
    >
      {label}
    </button>
  );
}
