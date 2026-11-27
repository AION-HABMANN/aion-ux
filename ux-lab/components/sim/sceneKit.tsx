"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { tt } from "@/lib/lang";

/**
 * The parts of the "real scene" standard (user rule 2026-11-27, first built for Day 15 Block 1.2): every option, prototype or device of a task is shown as the
 * person in the situation where it is really used, with the device on them, drawn in SVG and moving where it helps; a "What happens in real life" box says it in
 * plain words; where the device produces a number, "What the system concludes" stands next to "What is really happening". Everything is drawn and made up; no
 * camera or sensor is used. Motion stops when the learner asked for reduced motion.
 */

export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A clock that ticks every `ms` while `on`, frozen when the learner asked for reduced motion. */
export function useClock(ms: number, on = true) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!on || reduced()) return;
    const id = window.setInterval(() => setT((v) => v + 1), ms);
    return () => window.clearInterval(id);
  }, [ms, on]);
  return t;
}

export function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={clsx("min-h-[36px] rounded border px-2.5 text-[12px] font-semibold", on ? "border-[#1E3A5F] bg-[#1E3A5F] text-white" : "border-[#C3CCD6] bg-white text-[#26323F] hover:border-[#1E3A5F]")}>
      {children}
    </button>
  );
}

const TONES = {
  orange: "border-[#FED7AA] bg-[#FFF7ED] text-[#431407]",
  teal: "border-[#99F6E4] bg-[#F0FDFA] text-[#134E4A]",
  blue: "border-[#BFDBFE] bg-[#EFF6FF] text-[#1E3A5F]",
  violet: "border-[#DDD6FE] bg-[#F5F3FF] text-[#2E1065]",
  cyan: "border-[#A5F3FC] bg-[#ECFEFF] text-[#164E63]",
  slate: "border-[#CBD5E1] bg-[#F8FAFC] text-[#1E293B]",
};
export type Tone = keyof typeof TONES;

/** The plain-words box above a scene. */
export function RealLife({ title, children, tone = "orange" }: { title: string; children: ReactNode; tone?: Tone }) {
  return (
    <div className={clsx("rounded-lg border p-2.5 text-[12.5px]", TONES[tone])}>
      <p className="font-semibold">{title}</p>
      <div className="text-[12px]">{children}</div>
    </div>
  );
}

/** What the device or dashboard concludes, next to what is really happening. */
export function SysVsReal({ sys, real, match, sysLabel }: { sys: ReactNode; real: ReactNode; match: boolean; sysLabel?: string }) {
  return (
    <div className="grid gap-2 text-[12px] sm:grid-cols-2" aria-live="polite">
      <div className="rounded border border-[#FECACA] bg-[#FEF2F2] p-2"><p className="smallcaps text-[#991B1B]">{sysLabel ?? tt("What the system concludes", "Was das System schließt")}</p><p>{sys}</p></div>
      <div className={clsx("rounded border p-2", match ? "border-[#BBF7D0] bg-[#F0FDF4]" : "border-[#FDE68A] bg-[#FFFBEB]")}>
        <p className="smallcaps text-[#334155]">{tt("What is really happening", "Was wirklich passiert")} · {match ? tt("matches", "passt") : tt("does not match", "passt nicht")}</p>
        <p>{real}</p>
      </div>
    </div>
  );
}

/** A framed scene. */
export const SceneFrame = ({ children }: { children: ReactNode }) => <div className="overflow-hidden rounded-lg border border-line bg-white">{children}</div>;

/* ------------------------------------------------------------------ a person, side view */

export type Gear = "headband" | "cap" | "vr" | "glasses" | "helmet" | "strap";
export type Pt = { x: number; y: number };
export type PersonProps = {
  /** The neck, in scene coordinates. */
  x: number;
  y: number;
  /** 1 looks to the right, -1 to the left. */
  face?: 1 | -1;
  /** Head turn in degrees: positive looks down, negative up. */
  tilt?: number;
  skin?: string;
  hair?: string;
  shirt?: string;
  pants?: string;
  gear?: Gear[];
  eyes?: "open" | "down" | "closed";
  mouth?: "none" | "open" | "frown";
  brows?: boolean;
  /** A red glow where muscles move under a sensor. */
  glow?: "forehead" | "jaw";
  hand?: Pt;
  hand2?: Pt;
  pose?: "sit" | "stand" | "kneel";
  /** A small spiral over the head: dizzy. */
  dizzy?: boolean;
};

const EYE: Pt = { x: 15, y: -25 };
const rotP = (p: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return { x: p.x * Math.cos(a) - p.y * Math.sin(a), y: p.x * Math.sin(a) + p.y * Math.cos(a) };
};
/** Where the person's eye is, in scene coordinates, for gaze lines. */
export function eyeOf(p: Pick<PersonProps, "x" | "y" | "face" | "tilt">): Pt {
  const e = rotP(EYE, p.tilt ?? 0);
  return { x: p.x + (p.face ?? 1) * e.x, y: p.y + e.y };
}
/** A point on the head (local coordinates, before the turn), in scene coordinates: for cables and sensor lines. */
export function headPoint(p: Pick<PersonProps, "x" | "y" | "face" | "tilt">, local: Pt): Pt {
  const e = rotP(local, p.tilt ?? 0);
  return { x: p.x + (p.face ?? 1) * e.x, y: p.y + e.y };
}

function arm(p: PersonProps, hand: Pt, color: string) {
  const face = p.face ?? 1;
  const h = { x: (hand.x - p.x) * face, y: hand.y - p.y };
  const s = { x: 2, y: 10 };
  const raised = h.y < s.y - 10;
  const mid = raised ? { x: Math.min(s.x, h.x) - 16, y: (s.y + h.y) / 2 + 6 } : { x: (s.x + h.x) / 2 - 4, y: Math.max(s.y + 8, (s.y + h.y) / 2 + 14) };
  const pts = `${s.x},${s.y} ${mid.x},${mid.y} ${h.x},${h.y}`;
  return (
    <g>
      <polyline points={pts} stroke={shade(color)} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={pts} stroke={color} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={h.x} cy={h.y} r={4.5} fill={p.skin ?? "#F2C9A0"} />
    </g>
  );
}

export function Person(p: PersonProps) {
  const { x, y, face = 1, tilt = 0, skin = "#F2C9A0", hair = "#3F2A1E", shirt = "#1D4ED8", pants = "#334155", gear = [], eyes = "open", mouth = "none", pose = "sit" } = p;
  const has = (g: Gear) => gear.includes(g);
  return (
    <g transform={`translate(${x} ${y}) scale(${face} 1)`}>
      {p.hand2 && arm(p, p.hand2, shade(shirt))}
      <path d="M0 2 L-3 50" stroke={shirt} strokeWidth={18} strokeLinecap="round" />
      {has("strap") && <rect x={-12} y={18} width={22} height={5} rx={2} fill="#111827" />}
      {pose === "sit" && <path d="M-3 50 L38 50 L40 92" stroke={pants} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {pose === "stand" && (
        <g stroke={pants} strokeWidth={11} strokeLinecap="round">
          <line x1={-3} y1={50} x2={-7} y2={96} />
          <line x1={-3} y1={50} x2={5} y2={96} />
        </g>
      )}
      {pose === "kneel" && <path d="M-3 50 L22 70 L-14 74" stroke={pants} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {p.hand && !(p.hand.y < y) && arm(p, p.hand, shirt)}
      <g transform={`rotate(${tilt})`}>
        <circle cx={2} cy={-22} r={20} fill={skin} />
        {!has("helmet") && !has("cap") && <path d="M-17 -24 Q-14 -46 6 -44 Q22 -42 22 -32 Q10 -37 -2 -33 Q-10 -30 -12 -16 Z" fill={hair} />}
        <path d="M21 -24 L26 -18 L20 -16" fill={skin} stroke="#C98F62" strokeWidth={0.8} />
        <ellipse cx={EYE.x} cy={EYE.y} rx={2} ry={eyes === "open" ? 2.2 : eyes === "down" ? 1 : 0.4} fill="#1F2937" />
        {p.brows && <line x1={10} y1={-32} x2={19} y2={-29} stroke="#1F2937" strokeWidth={2} strokeLinecap="round" />}
        {mouth === "open" && <ellipse cx={15} cy={-11} rx={3} ry={2.6} fill="#7F1D1D" />}
        {mouth === "frown" && <path d="M11 -10 Q15 -13 19 -10" stroke="#7F1D1D" strokeWidth={1.4} fill="none" />}
        {p.glow === "forehead" && <circle cx={14} cy={-36} r={8} fill="#EF4444" fillOpacity={0.35} />}
        {p.glow === "jaw" && <circle cx={11} cy={-8} r={8} fill="#EF4444" fillOpacity={0.35} />}
        {has("headband") && (
          <g>
            <path d="M-18 -26 Q2 -50 22 -35" stroke="#334155" strokeWidth={4} fill="none" strokeLinecap="round" />
            {[-12, -2, 8, 17].map((cx, i) => <circle key={i} cx={cx} cy={[-36, -42, -42, -37][i]} r={2.3} fill="#94A3B8" stroke="#334155" />)}
            <rect x={-24} y={-32} width={8} height={10} rx={2} fill="#334155" />
            <circle cx={-20} cy={-29} r={1.3} fill="#38BDF8" />
          </g>
        )}
        {has("cap") && (
          <g>
            <path d="M-18 -20 Q-18 -46 4 -45 Q24 -44 23 -30 Q4 -36 -18 -20 Z" fill="#CBD5E1" stroke="#64748B" />
            {[[-12, -30], [-6, -38], [3, -41], [12, -38], [18, -33], [-4, -30], [6, -33], [-12, -22]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={2.2} fill="#1E3A5F" />)}
          </g>
        )}
        {has("helmet") && <path d="M-19 -26 Q-17 -48 4 -47 Q25 -46 24 -28 L29 -26 L-21 -26 Z" fill="#FACC15" stroke="#CA8A04" />}
        {has("glasses") && (
          <g>
            <circle cx={EYE.x} cy={EYE.y} r={5} fill="#FFFFFF" fillOpacity={0.25} stroke="#111827" strokeWidth={1.6} />
            <line x1={EYE.x - 5} y1={EYE.y} x2={-6} y2={-26} stroke="#111827" strokeWidth={1.6} />
            <circle cx={21} cy={-31} r={1.8} fill="#DC2626" />
          </g>
        )}
        {has("vr") && (
          <g>
            <path d="M8 -31 Q-8 -40 -18 -24" stroke="#111827" strokeWidth={3} fill="none" />
            <rect x={7} y={-35} width={20} height={15} rx={4} fill="#111827" />
            <rect x={24} y={-31} width={3} height={7} rx={1} fill="#38BDF8" />
          </g>
        )}
      </g>
      {p.hand && p.hand.y < y && arm(p, p.hand, shirt)}
      {p.dizzy && <path d="M-6 -58 q6 -6 12 0 q-6 6 -10 0 q4 -4 7 0" stroke="#7C3AED" strokeWidth={1.4} fill="none" />}
    </g>
  );
}

function shade(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.round(v * 0.72));
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, "0")).join("")}`;
}

/** A desk monitor with an optional eye-tracker bar under the screen (infrared lights blink with `t`). Returns the frame only; draw the screen content on top. */
export function Monitor({ x, y, w, h, tracker = false, t = 0 }: { x: number; y: number; w: number; h: number; tracker?: boolean; t?: number }) {
  return (
    <g>
      <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx={3} fill="#1E293B" />
      <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" />
      <rect x={x + w / 2 - 4} y={y + h + 4} width={8} height={tracker ? 26 : 22} fill="#475569" />
      <rect x={x + w / 2 - 18} y={y + h + (tracker ? 30 : 26)} width={36} height={4} fill="#475569" />
      {tracker && (
        <g>
          <rect x={x + w / 2 - 30} y={y + h + 6} width={60} height={6} rx={2} fill="#111827" />
          {[-20, 0, 20].map((d) => <circle key={d} cx={x + w / 2 + d} cy={y + h + 9} r={1.6} fill={t % 2 ? "#7F1D1D" : "#EF4444"} />)}
        </g>
      )}
    </g>
  );
}

/** A dashed gaze line from an eye to a point, with the gaze dot. */
export const Gaze = ({ from, to, lost = false }: { from: Pt; to: Pt; lost?: boolean }) => (
  <g>
    <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={lost ? "#94A3B8" : "#DC2626"} strokeWidth={1.2} strokeDasharray="4 3" strokeOpacity={0.8} />
    {!lost && <circle cx={to.x} cy={to.y} r={4.5} fill="#DC2626" fillOpacity={0.55} />}
  </g>
);

/** A speech bubble. */
export function Bubble({ x, y, w, text, tail = "left", tone = "#FFFFFF" }: { x: number; y: number; w: number; text: string; tail?: "left" | "right" | "none"; tone?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={16} rx={5} fill={tone} stroke="#CBD5E1" />
      {tail === "left" && <path d={`M${x + 8} ${y + 16} l-5 6 l10 -6`} fill={tone} stroke="#CBD5E1" />}
      {tail === "right" && <path d={`M${x + w - 8} ${y + 16} l5 6 l-10 -6`} fill={tone} stroke="#CBD5E1" />}
      <text x={x + w / 2} y={y + 11} textAnchor="middle" fontSize={7.5} fill="#1E293B">{text}</text>
    </g>
  );
}

/** An eye-tracking lab session on a page with a flashing banner: a colleague looks for ten seconds without a task, the eyes jump to the banner when it flashes. */
export function LabHeatScene({ t, who, brand, small = false }: { t: number; who: string; brand: string; small?: boolean }) {
  const sec = t % 11;
  const flash = t % 2 === 0;
  const targets: Pt[] = [{ x: 262, y: 62 }, { x: 248, y: 60 }, { x: 236, y: 88 }, { x: 276, y: 63 }, { x: 258, y: 61 }, { x: 290, y: 96 }, { x: 265, y: 64 }];
  const tg = targets[t % targets.length];
  const p = { x: 92, y: 96, face: 1 as const, tilt: 4 };
  return (
    <svg viewBox="0 0 360 180" role={small ? undefined : "img"} aria-hidden={small || undefined} aria-label={small ? undefined : tt("A colleague sits at a monitor with an eye-tracker; the page has a flashing banner, and the gaze line keeps jumping to it; a researcher says: just look at the page", "Ein Kollege sitzt an einem Monitor mit Eye-Tracker; die Seite hat ein blinkendes Banner, und die Blicklinie springt immer wieder dorthin; ein Forscher sagt: Schauen Sie einfach auf die Seite")} className="h-auto w-full">
      <rect width={360} height={180} fill="#F5F3FF" />
      <rect x={130} y={150} width={220} height={7} fill="#4C1D95" fillOpacity={0.3} />
      <Monitor x={206} y={40} w={116} h={72} tracker t={t} />
      <rect x={206} y={40} width={116} height={8} fill={brand} />
      <rect x={210} y={51} width={108} height={22} rx={2} fill={flash ? "#F59E0B" : "#FB923C"} />
      <text x={264} y={65} textAnchor="middle" fontSize={7} fontWeight={700} fill="#FFFFFF">{tt("🎉 3 months free! 🎉", "🎉 3 Monate gratis! 🎉")}</text>
      {[0, 1, 2].map((i) => <rect key={i} x={212 + i * 36} y={80} width={32} height={10} rx={1.5} fill="#FFFFFF" stroke="#CBD5E1" />)}
      {[0, 1, 2].map((i) => <rect key={i} x={212 + i * 36} y={94} width={32} height={10} rx={1.5} fill="#FFFFFF" stroke="#CBD5E1" />)}
      <rect x={52} y={110} width={10} height={60} rx={3} fill="#64748B" />
      <rect x={52} y={146} width={60} height={6} rx={3} fill="#64748B" />
      <Person {...p} shirt="#6D28D9" hand={{ x: 170, y: 148 }} />
      <rect x={60} y={118} width={18} height={10} rx={1.5} fill="#FFFFFF" stroke="#6D28D9" />
      <text x={69} y={125.5} textAnchor="middle" fontSize={5.5} fill="#6D28D9">{tt("LAB", "LABOR")}</text>
      <Gaze from={eyeOf(p)} to={tg} />
      <Person x={22} y={70} face={1} shirt="#0F766E" hair="#9CA3AF" pose="stand" hand={{ x: 40, y: 92 }} />
      <Bubble x={4} y={22} w={104} text={tt("“Just look at the page.”", "„Schauen Sie einfach auf die Seite.“")} />
      {!small && (
        <g fontSize={7.5} fill="#334155">
          <text x={264} y={30} textAnchor="middle" fontWeight={700} fill="#4C1D95">{tt(`${who} · 0:${String(Math.min(sec, 10)).padStart(2, "0")} of 0:10 · no task`, `${who} · 0:${String(Math.min(sec, 10)).padStart(2, "0")} von 0:10 · keine Aufgabe`)}</text>
          <text x={264} y={172} textAnchor="middle">{tt("eye-tracker under the screen", "Eye-Tracker unter dem Bildschirm")}</text>
        </g>
      )}
    </svg>
  );
}
