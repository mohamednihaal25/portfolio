"use client";

import { useRef, useCallback, useEffect } from "react";
import "./BorderGlow.css";

// ── Helpers ───────────────────────────────────────────────────────
function parseHSL(hslStr: string): { h: number; s: number; l: number } {
  const m = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!m) return { h: 240, s: 70, l: 70 };
  return { h: parseFloat(m[1]), s: parseFloat(m[2]), l: parseFloat(m[3]) };
}

function buildGlowVars(glowColor: string, intensity: number): Record<string, string> {
  const { h, s, l } = parseHSL(glowColor);
  const base = `${h}deg ${s}% ${l}%`;
  const ops  = [100, 60, 50, 40, 30, 20, 10];
  const keys = ["", "-60", "-50", "-40", "-30", "-20", "-10"];
  const vars: Record<string, string> = {};
  for (let i = 0; i < ops.length; i++) {
    vars[`--glow-color${keys[i]}`] =
      `hsl(${base} / ${Math.min(ops[i] * intensity, 100)}%)`;
  }
  return vars;
}

const GRADIENT_POSITIONS = [
  "80% 55%","69% 34%","8% 6%","41% 38%","86% 85%","82% 18%","51% 4%",
];
const GRADIENT_KEYS = [
  "--gradient-one","--gradient-two","--gradient-three","--gradient-four",
  "--gradient-five","--gradient-six","--gradient-seven",
];
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1];

function buildGradientVars(colors: string[]): Record<string, string> {
  const vars: Record<string, string> = {};
  for (let i = 0; i < 7; i++) {
    const c = colors[Math.min(COLOR_MAP[i], colors.length - 1)];
    vars[GRADIENT_KEYS[i]] =
      `radial-gradient(at ${GRADIENT_POSITIONS[i]}, ${c} 0px, transparent 50%)`;
  }
  vars["--gradient-base"] = `linear-gradient(${colors[0]} 0 100%)`;
  return vars;
}

// ── Component ─────────────────────────────────────────────────────
interface BorderGlowProps {
  children:        React.ReactNode;
  className?:      string;
  edgeSensitivity?: number;
  glowColor?:      string;
  backgroundColor?: string;
  borderRadius?:   number;
  glowRadius?:     number;
  glowIntensity?:  number;
  coneSpread?:     number;
  fillOpacity?:    number;
  colors?:         string[];
}

export function BorderGlow({
  children,
  className        = "",
  edgeSensitivity  = 30,
  glowColor        = "240 70 70",
  backgroundColor  = "#0d0f14",
  borderRadius     = 16,
  glowRadius       = 40,
  glowIntensity    = 1.0,
  coneSpread       = 25,
  fillOpacity      = 0.4,
  colors           = ["#6366f1", "#8b5cf6", "#3b82f6"],
}: BorderGlowProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const getCenter = useCallback((el: HTMLElement) => {
    const { width, height } = el.getBoundingClientRect();
    return [width / 2, height / 2] as const;
  }, []);

  const getEdgeProximity = useCallback(
    (el: HTMLElement, x: number, y: number) => {
      const [cx, cy] = getCenter(el);
      const dx = x - cx;
      const dy = y - cy;
      let kx = Infinity;
      let ky = Infinity;
      if (dx !== 0) kx = cx / Math.abs(dx);
      if (dy !== 0) ky = cy / Math.abs(dy);
      return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
    },
    [getCenter]
  );

  const getCursorAngle = useCallback(
    (el: HTMLElement, x: number, y: number) => {
      const [cx, cy] = getCenter(el);
      const dx = x - cx;
      const dy = y - cy;
      if (dx === 0 && dy === 0) return 0;
      let deg = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      if (deg < 0) deg += 360;
      return deg;
    },
    [getCenter]
  );

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x    = e.clientX - rect.left;
      const y    = e.clientY - rect.top;
      const edge  = getEdgeProximity(card, x, y);
      const angle = getCursorAngle(card, x, y);
      card.style.setProperty("--edge-proximity", (edge * 100).toFixed(3));
      card.style.setProperty("--cursor-angle",   `${angle.toFixed(3)}deg`);
    },
    [getEdgeProximity, getCursorAngle]
  );

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    el.addEventListener("pointermove", handlePointerMove);
    return () => el.removeEventListener("pointermove", handlePointerMove);
  }, [handlePointerMove]);

  const glowVars     = buildGlowVars(glowColor, glowIntensity);
  const gradientVars = buildGradientVars(colors);

  const cssVars = {
    "--card-bg":         backgroundColor,
    "--edge-sensitivity": edgeSensitivity,
    "--border-radius":   `${borderRadius}px`,
    "--glow-padding":    `${glowRadius}px`,
    "--cone-spread":      coneSpread,
    "--fill-opacity":     fillOpacity,
    ...glowVars,
    ...gradientVars,
  } as React.CSSProperties;

  return (
    <div
      ref={cardRef}
      className={`border-glow-card ${className}`}
      style={cssVars}
    >
      <span className="edge-light" />
      <div className="border-glow-inner">{children}</div>
    </div>
  );
}
