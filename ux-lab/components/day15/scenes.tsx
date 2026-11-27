"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { tt } from "@/lib/lang";

/**
 * Day 15 · Block 1.2 · LearningPulse's three approaches as real scenes (show it real, user rule 2026-11-27). Each variant shows the person and the device
 * that make the number on the screen: A, a learner at home with a webcam and an EEG headband, tracked live, so the focus meter can be compared with what she
 * really does; B, a volunteer in a lab with an eye-tracker under the monitor and a researcher watching, with the recording replayed on the prototype; C, a
 * research volunteer in an EEG cap who tries to move a cursor by imagining a movement, the steps from brain to action, and the radar the team keeps.
 * Everything is drawn and made up; no camera, sensor or brain signal is used. Motion respects the reduced-motion setting.
 */

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A clock that ticks every `ms` while `on`, frozen when the learner asked for reduced motion. */
function useClock(ms: number, on = true) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!on || reduced()) return;
    const id = window.setInterval(() => setT((v) => v + 1), ms);
    return () => window.clearInterval(id);
  }, [ms, on]);
  return t;
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={clsx("min-h-[36px] rounded border px-2.5 text-[12px] font-semibold", on ? "border-[#1E3A5F] bg-[#1E3A5F] text-white" : "border-[#C3CCD6] bg-white text-[#26323F] hover:border-[#1E3A5F]")}>
      {children}
    </button>
  );
}

const rot = (x: number, y: number, cx: number, cy: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), y: cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a) };
};

/* ================================================================== Variant A · tracked live at home */

export type PhaseA = "watch" | "write" | "think" | "phone" | "scratch";
const ORDER_A: PhaseA[] = ["watch", "write", "watch", "think", "phone", "watch", "scratch"];
const FOCUS_A: Record<PhaseA, number> = { watch: 76, write: 41, think: 52, phone: 38, scratch: 27 };
const TILT: Record<PhaseA, number> = { watch: 0, write: 24, think: -16, phone: 30, scratch: 6 };
const TARGET: Record<PhaseA, { x: number; y: number }> = { watch: { x: 268, y: 95 }, write: { x: 178, y: 146 }, think: { x: 165, y: 30 }, phone: { x: 212, y: 147 }, scratch: { x: 268, y: 95 } };
const HAND: Record<PhaseA, { x: number; y: number }> = { watch: { x: 160, y: 148 }, write: { x: 180, y: 146 }, think: { x: 122, y: 94 }, phone: { x: 206, y: 146 }, scratch: { x: 100, y: 56 } };
const eyesOnScreen = (p: PhaseA) => p === "watch" || p === "scratch";

/** The learner at her desk: webcam on the laptop, EEG headband on her head, the gaze line to wherever she looks. Static when `t` does not change. */
export function SceneA({ phase, t, focus, small = false }: { phase: PhaseA; t: number; focus: number; small?: boolean }) {
  const tilt = TILT[phase];
  const eye = rot(116, 74, 100, 98, tilt);
  const tg = TARGET[phase];
  const hand = HAND[phase];
  const elbow = { x: (100 + hand.x) / 2 - 4, y: Math.max(118, (108 + hand.y) / 2 + 14) };
  const found = eyesOnScreen(phase);
  const paused = focus < 50;
  const jx = Math.sin(t * 1.3) * 6;
  const jy = Math.cos(t * 1.9) * 4;
  return (
    <svg viewBox="0 0 360 200" role={small ? undefined : "img"} aria-hidden={small || undefined} aria-label={small ? undefined : tt("A learner at her desk at home, a webcam on top of the laptop and an EEG headband on her head; a dashed line shows where she is looking", "Eine Lernerin zu Hause am Schreibtisch, eine Webcam oben am Laptop und ein EEG-Stirnband auf dem Kopf; eine gestrichelte Linie zeigt, wohin sie schaut")} className="h-auto w-full">
      <rect x={0} y={0} width={360} height={200} fill="#F8FAFC" />
      <rect x={250} y={10} width={50} height={36} rx={2} fill="#E0F2FE" stroke="#BAE6FD" />
      <line x1={275} y1={10} x2={275} y2={46} stroke="#BAE6FD" />
      {/* chair and desk */}
      <rect x={52} y={110} width={10} height={70} rx={3} fill="#64748B" />
      <rect x={52} y={150} width={64} height={7} rx={3} fill="#64748B" />
      <rect x={140} y={155} width={210} height={8} fill="#B45309" />
      <rect x={150} y={163} width={6} height={37} fill="#92400E" />
      <rect x={334} y={163} width={6} height={37} fill="#92400E" />
      {/* notebook, pen and phone */}
      <rect x={160} y={149} width={40} height={6} fill="#FFFFFF" stroke="#CBD5E1" />
      {phase === "write" && <text x={180} y={140} textAnchor="middle" fontSize={11} fontFamily="cursive" fill="#1E3A8A">¾ + ½ = 1¼</text>}
      <rect x={204} y={150} width={18} height={5} rx={1.5} fill={phase === "phone" ? "#38BDF8" : "#334155"} />
      {phase === "phone" && (
        <g>
          <rect x={196} y={120} width={66} height={16} rx={4} fill="#0F172A" />
          <text x={229} y={131} textAnchor="middle" fontSize={8} fill="#FFFFFF">{tt("💬 new message", "💬 neue Nachricht")}</text>
        </g>
      )}
      {/* laptop */}
      <polygon points="214,150 330,150 338,156 206,156" fill="#94A3B8" />
      <rect x={222} y={60} width={104} height={90} rx={4} fill="#1E293B" />
      <rect x={227} y={68} width={94} height={76} fill="#FFFFFF" />
      <circle cx={274} cy={64} r={2.2} fill="#0F172A" />
      <circle cx={280} cy={64} r={1.4} fill="#22C55E" className={small ? "" : "motion-safe:animate-pulse"} />
      <rect x={231} y={72} width={86} height={46} fill="#FEF3C7" />
      <circle cx={250} cy={95} r={12} fill="#FFFFFF" stroke="#B45309" />
      <path d="M250 95 L250 83 A12 12 0 1 1 238 95 Z" fill="#F59E0B" />
      <text x={290} y={92} textAnchor="middle" fontSize={10} fontWeight={700} fill="#78350F">¾ = ?</text>
      <text x={290} y={106} textAnchor="middle" fontSize={7} fill="#78350F">{tt("Lesson 7", "Lektion 7")}</text>
      {paused && (
        <g>
          <rect x={231} y={72} width={86} height={46} fill="#0F172A" fillOpacity={0.55} />
          <text x={274} y={99} textAnchor="middle" fontSize={11} fontWeight={700} fill="#FFFFFF">{tt("⏸ paused", "⏸ pausiert")}</text>
        </g>
      )}
      <rect x={231} y={124} width={86} height={5} rx={2} fill="#FDE7DA" />
      <rect x={231} y={124} width={(86 * focus) / 100} height={5} rx={2} fill={paused ? "#DC2626" : "#EA580C"} />
      <text x={231} y={138} fontSize={7} fill="#475569">{tt(`focus ${focus}`, `Fokus ${focus}`)}</text>
      {found && <circle cx={262 + jx} cy={92 + jy} r={5} fill="#DC2626" fillOpacity={0.55} />}
      {/* the webcam looking for the eyes */}
      <line x1={274} y1={64} x2={eye.x + 6} y2={eye.y - 6} stroke={found ? "#22C55E" : "#EF4444"} strokeDasharray="2 3" strokeOpacity={0.7} />
      <line x1={274} y1={64} x2={eye.x + 4} y2={eye.y + 10} stroke={found ? "#22C55E" : "#EF4444"} strokeDasharray="2 3" strokeOpacity={0.7} />
      {/* body and arm */}
      <path d="M98 100 L92 152" stroke="#1D4ED8" strokeWidth={20} strokeLinecap="round" />
      <path d="M92 152 L140 152 L142 196" stroke="#334155" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={`100,110 ${elbow.x},${elbow.y} ${hand.x},${hand.y}`} stroke="#1D4ED8" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hand.x} cy={hand.y} r={4.5} fill="#E8B58C" />
      {phase === "write" && <line x1={hand.x + 2} y1={hand.y - 4} x2={hand.x + 8} y2={hand.y + 4} stroke="#1E3A8A" strokeWidth={2} />}
      {/* head with headband, turned by the phase */}
      <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: "100px 98px", transformBox: "view-box" }} className="motion-safe:transition-transform motion-safe:duration-500">
        <circle cx={100} cy={76} r={21} fill="#F2C9A0" />
        <path d="M80 72 Q84 50 104 52 Q120 54 121 66 Q110 60 98 64 Q90 66 86 80 Z" fill="#3F2A1E" />
        <path d="M120 77 L125 82 L119 84" fill="#F2C9A0" stroke="#D9A47A" strokeWidth={1} />
        <ellipse cx={115} cy={73} rx={2} ry={phase === "write" || phase === "phone" ? 1 : 2.2} fill="#1F2937" />
        <path d="M80 70 Q100 46 121 63" stroke="#334155" strokeWidth={4} fill="none" strokeLinecap="round" />
        {[0.15, 0.4, 0.65, 0.88].map((k) => {
          const p = { x: 80 + (121 - 80) * k, y: 70 - Math.sin(Math.PI * k) * 18 + (k > 0.5 ? (k - 0.5) * -10 : 0) };
          return <circle key={k} cx={p.x} cy={p.y} r={2.3} fill="#94A3B8" stroke="#334155" />;
        })}
        <rect x={74} y={66} width={8} height={10} rx={2} fill="#334155" />
        <circle cx={78} cy={69} r={1.3} fill="#38BDF8" className={small ? "" : "motion-safe:animate-pulse"} />
      </g>
      {/* where she looks */}
      <line x1={eye.x} y1={eye.y} x2={tg.x} y2={tg.y} stroke="#DC2626" strokeWidth={1.2} strokeDasharray="4 3" strokeOpacity={0.8} />
      {phase === "think" && (
        <g>
          <ellipse cx={168} cy={30} rx={50} ry={15} fill="#FFFFFF" stroke="#CBD5E1" />
          <circle cx={135} cy={52} r={3} fill="#FFFFFF" stroke="#CBD5E1" />
          <text x={168} y={33} textAnchor="middle" fontSize={8} fill="#334155">{tt("¾ is more than ½ …", "¾ ist mehr als ½ …")}</text>
        </g>
      )}
      {!small && (
        <g fontSize={7.5} fill="#475569">
          <text x={286} y={56} textAnchor="middle">{tt("webcam", "Webcam")}</text>
          <text x={62} y={44}>{tt("EEG headband", "EEG-Stirnband")}</text>
          <line x1={74} y1={47} x2={84} y2={58} stroke="#94A3B8" />
        </g>
      )}
    </svg>
  );
}

/** What the camera sees of the face: the eyes found (green box) or lost (red). */
function CameraView({ phase }: { phase: PhaseA }) {
  const found = eyesOnScreen(phase);
  const down = phase === "write" || phase === "phone";
  const dx = phase === "think" ? -4 : 0;
  return (
    <svg viewBox="0 0 120 80" role="img" aria-label={found ? tt("Camera view: the eyes are found", "Kamerabild: Die Augen werden erkannt") : tt("Camera view: the eyes are not found", "Kamerabild: Die Augen werden nicht erkannt")} className="h-auto w-full rounded bg-[#0F172A]">
      <ellipse cx={60} cy={46} rx={24} ry={30} fill="#C9A27E" transform={down ? "translate(0 8)" : phase === "think" ? "translate(0 -4)" : undefined} />
      <path d="M36 34 Q60 6 84 34" stroke="#334155" strokeWidth={5} fill="none" transform={down ? "translate(0 8)" : undefined} />
      {down ? (
        <g stroke="#1F2937" strokeWidth={2}>
          <line x1={46} y1={52} x2={54} y2={53} />
          <line x1={66} y1={53} x2={74} y2={52} />
        </g>
      ) : (
        <g fill="#1F2937">
          <circle cx={50 + dx} cy={40} r={2.5} />
          <circle cx={70 + dx} cy={40} r={2.5} />
        </g>
      )}
      <rect x={38} y={down ? 44 : 32} width={44} height={16} fill="none" stroke={found ? "#22C55E" : "#EF4444"} strokeWidth={1.5} strokeDasharray={found ? undefined : "3 2"} />
      <text x={4} y={10} fontSize={7} fill={found ? "#86EFAC" : "#FCA5A5"}>{found ? tt("● eyes found", "● Augen erkannt") : tt("● eyes not found", "● Augen nicht erkannt")}</text>
    </svg>
  );
}

/** The raw headband signal: a calm wave, slower waves while thinking, big spikes when she scratches (muscle, not brain). */
function EegTrace({ phase, t }: { phase: PhaseA; t: number }) {
  const pts = Array.from({ length: 60 }, (_, i) => {
    const k = i + t * 3;
    let v = Math.sin(k * 0.9) * 4 + Math.sin(k * 2.3) * 2;
    if (phase === "think") v = Math.sin(k * 0.45) * 8 + Math.sin(k * 2.1) * 1.5;
    if (phase === "scratch") v = (i % 9 < 3 ? (i % 2 ? 16 : -16) : 0) + Math.sin(k * 3.1) * 6;
    if (phase === "write" || phase === "phone") v = Math.sin(k * 1.4) * 5 + Math.sin(k * 3.7) * 3;
    return `${(i / 59) * 200},${20 - v}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 200 40" role="img" aria-label={phase === "scratch" ? tt("Headband signal with large spikes", "Signal des Stirnbands mit großen Ausschlägen") : tt("Headband signal as a wave", "Signal des Stirnbands als Welle")} className="h-auto w-full rounded bg-[#0F172A]">
      <polyline points={pts} fill="none" stroke={phase === "scratch" ? "#F87171" : "#38BDF8"} strokeWidth={1.3} />
    </svg>
  );
}

const READ_A = (): Record<PhaseA, { sys: string; real: string; match: boolean }> => ({
  watch: { sys: tt("Eyes on the video, steady signal → focus high: “Great focus!”", "Augen auf dem Video, ruhiges Signal → Fokus hoch: „Toller Fokus!“"), real: tt("Mia watches the explanation.", "Mia schaut die Erklärung an."), match: true },
  write: { sys: tt("Eyes not on the screen → “Your attention dropped”, video paused", "Augen nicht auf dem Bildschirm → „Ihre Aufmerksamkeit ist gesunken“, Video pausiert"), real: tt("Mia writes the fraction in her notebook, which is exactly what the lesson asked her to do.", "Mia schreibt den Bruch in ihr Heft, genau das, was die Lektion von ihr verlangt."), match: false },
  think: { sys: tt("Gaze off the screen, slow waves → focus sinking", "Blick weg vom Bildschirm, langsame Wellen → Fokus sinkt"), real: tt("Mia thinks about the answer. Looking away while thinking is normal.", "Mia denkt über die Antwort nach. Beim Nachdenken wegzuschauen ist normal."), match: false },
  phone: { sys: tt("Eyes not on the screen → “Your attention dropped”, video paused", "Augen nicht auf dem Bildschirm → „Ihre Aufmerksamkeit ist gesunken“, Video pausiert"), real: tt("Mia reads a message on her phone. This time the reading is right.", "Mia liest eine Nachricht auf dem Handy. Diesmal stimmt die Deutung."), match: true },
  scratch: { sys: tt("Sharp spikes in the brain signal → focus very low, “overload”", "Starke Ausschläge im Hirnsignal → Fokus sehr niedrig, „Überlastung“"), real: tt("Mia scratches under the headband. The spikes come from muscle movement, not from her brain; her eyes stay on the video.", "Mia kratzt sich unter dem Stirnband. Die Ausschläge kommen von der Muskelbewegung, nicht vom Gehirn; ihre Augen bleiben auf dem Video."), match: false },
});

const LABEL_A = (): Record<PhaseA, string> => ({
  watch: tt("Watches the video", "Schaut das Video"),
  write: tt("Writes the fraction on paper", "Schreibt den Bruch auf Papier"),
  think: tt("Looks up and thinks", "Schaut hoch und denkt nach"),
  phone: tt("Reads a message on the phone", "Liest eine Nachricht auf dem Handy"),
  scratch: tt("Scratches under the headband", "Kratzt sich unter dem Stirnband"),
});

/** Variant A: the live scene, the camera and the headband feed the focus meter of the lesson screen below; the learner sets what Mia really does. */
export function LiveFocusA({ screen }: { screen: (focus: number) => ReactNode }) {
  const [auto, setAuto] = useState(true);
  const [manual, setManual] = useState<PhaseA>("watch");
  const t = useClock(200);
  const step = Math.floor(t / 14);
  const phase = auto && !reduced() ? ORDER_A[step % ORDER_A.length] : manual;
  const focus = Math.max(5, Math.min(99, FOCUS_A[phase] + Math.round(Math.sin(t * 0.7) * 3)));
  const r = READ_A()[phase];
  return (
    <div className="space-y-2">
      <div className="rounded-lg border border-[#FED7AA] bg-[#FFF7ED] p-2.5 text-[12.5px] text-[#431407]">
        <p className="font-semibold">{tt("What happens in real life: Mia, 15, learns at home", "Was im echten Leben passiert: Mia, 15, lernt zu Hause")}</p>
        <p className="text-[12px]">{tt("The laptop's webcam watches her eyes the whole time, and an EEG headband (a strip with sensors on the forehead) measures tiny electrical signals from her head. LearningPulse turns both into one number, “Your focus”, every second, and pauses the video when it drops below 50.", "Die Webcam des Laptops beobachtet die ganze Zeit ihre Augen, und ein EEG-Stirnband (ein Band mit Sensoren an der Stirn) misst winzige elektrische Signale an ihrem Kopf. LearningPulse macht daraus jede Sekunde eine Zahl, „Ihr Fokus“, und pausiert das Video, wenn sie unter 50 fällt.")}</p>
      </div>
      <div className="grid gap-2 sm:grid-cols-[1fr_150px]">
        <div className="overflow-hidden rounded-lg border border-line bg-white"><SceneA phase={phase} t={t} focus={focus} /></div>
        <div className="space-y-2 text-[11px] text-[#334155]">
          <div><p className="font-semibold">{tt("What the webcam sees", "Was die Webcam sieht")}</p><CameraView phase={phase} /></div>
          <div><p className="font-semibold">{tt("What the headband sends", "Was das Stirnband sendet")}</p><EegTrace phase={phase} t={t} /></div>
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-[11.5px] font-semibold text-[#334155]">{tt("What is Mia really doing? Choose, or let it play", "Was tut Mia wirklich? Wählen Sie, oder lassen Sie es laufen")}</p>
        <div className="flex flex-wrap gap-1.5">
          <Chip on={auto} onClick={() => setAuto((v) => !v)}>{auto ? tt("⏸ Stop auto-play", "⏸ Automatik anhalten") : tt("▶ Auto-play", "▶ Automatisch abspielen")}</Chip>
          {(Object.keys(LABEL_A()) as PhaseA[]).map((p) => (
            <Chip key={p} on={!auto && manual === p} onClick={() => { setAuto(false); setManual(p); }}>{LABEL_A()[p]}</Chip>
          ))}
        </div>
      </div>
      <div className="grid gap-2 text-[12px] sm:grid-cols-2" aria-live="polite">
        <div className="rounded border border-[#FECACA] bg-[#FEF2F2] p-2"><p className="smallcaps text-[#991B1B]">{tt("What the system concludes", "Was das System schließt")}</p><p>{r.sys}</p></div>
        <div className={clsx("rounded border p-2", r.match ? "border-[#BBF7D0] bg-[#F0FDF4]" : "border-[#FDE68A] bg-[#FFFBEB]")}>
          <p className="smallcaps text-[#334155]">{tt("What is really happening", "Was wirklich passiert")} · {r.match ? tt("matches", "passt") : tt("does not match", "passt nicht")}</p>
          <p>{r.real}</p>
        </div>
      </div>
      <p className="text-[11.5px] font-semibold text-[#334155]">{tt("Mia's lesson screen, driven by the same measurement:", "Mias Lektionsbildschirm, gesteuert von derselben Messung:")}</p>
      {screen(focus)}
    </div>
  );
}

/* ================================================================== Variant B · a prototype test in the lab */

type Fx = { x: number; y: number };
const PATH_OLD: Fx[] = [{ x: 38, y: 38 }, { x: 55, y: 48 }, { x: 42, y: 60 }, { x: 50, y: 86 }, { x: 78, y: 88 }, { x: 22, y: 88 }, { x: 64, y: 90 }, { x: 10, y: 30 }, { x: 50, y: 88 }];
const PATH_NEW: Fx[] = [{ x: 38, y: 38 }, { x: 55, y: 48 }, { x: 42, y: 60 }, { x: 60, y: 86 }, { x: 82, y: 88 }];

/** The lab: the volunteer at a monitor with an eye-tracker bar under it, the researcher watching the gaze live on a second screen, the signed consent. */
export function SceneB({ t, small = false }: { t: number; small?: boolean }) {
  const blink = t % 2 === 0;
  const gx = 255 + Math.sin(t * 0.9) * 14;
  const gy = 78 + Math.cos(t * 1.3) * 8;
  return (
    <svg viewBox="0 0 360 170" role={small ? undefined : "img"} aria-hidden={small || undefined} aria-label={small ? undefined : tt("A lab: a volunteer looks at a monitor with an eye-tracker bar under it; a researcher next to her watches the gaze point live on a laptop; a signed consent form lies on the desk", "Ein Labor: Eine Freiwillige schaut auf einen Monitor mit einer Eye-Tracking-Leiste darunter; ein Forscher neben ihr sieht den Blickpunkt live auf einem Laptop; eine unterschriebene Einwilligung liegt auf dem Tisch")} className="h-auto w-full">
      <rect x={0} y={0} width={360} height={170} fill="#F0FDFA" />
      <rect x={0} y={130} width={360} height={7} fill="#0F766E" fillOpacity={0.35} />
      {/* volunteer */}
      <circle cx={40} cy={70} r={17} fill="#C68B59" />
      <path d="M24 66 Q28 48 44 50 Q57 52 56 64 Q46 58 36 62 Z" fill="#1F2937" />
      <circle cx={52} cy={68} r={1.8} fill="#111827" />
      <path d="M38 88 L34 130" stroke="#7C3AED" strokeWidth={17} strokeLinecap="round" />
      <polyline points="40,98 60,116 78,126" stroke="#7C3AED" strokeWidth={7} fill="none" strokeLinecap="round" />
      {/* monitor with the eye-tracker bar */}
      <rect x={86} y={38} width={84} height={58} rx={3} fill="#1E293B" />
      <rect x={90} y={42} width={76} height={50} fill="#FFFFFF" />
      <rect x={90} y={42} width={76} height={8} fill="#0F766E" />
      <rect x={94} y={54} width={36} height={18} fill="#CCFBF1" />
      <rect x={134} y={54} width={28} height={4} fill="#CBD5E1" />
      <rect x={134} y={61} width={24} height={4} fill="#CBD5E1" />
      <rect x={146} y={43.5} width={18} height={5} rx={1} fill="#FFFFFF" fillOpacity={0.8} />
      <rect x={124} y={96} width={8} height={30} fill="#475569" />
      <rect x={110} y={126} width={36} height={4} fill="#475569" />
      <rect x={100} y={99} width={56} height={6} rx={2} fill="#111827" />
      {[108, 128, 148].map((x) => <circle key={x} cx={x} cy={102} r={1.6} fill={blink ? "#EF4444" : "#7F1D1D"} />)}
      <line x1={110} y1={100} x2={52} y2={68} stroke="#EF4444" strokeOpacity={0.35} strokeDasharray="2 3" />
      <line x1={146} y1={100} x2={52} y2={70} stroke="#EF4444" strokeOpacity={0.35} strokeDasharray="2 3" />
      {/* consent form */}
      <rect x={176} y={120} width={30} height={10} fill="#FFFFFF" stroke="#94A3B8" transform="rotate(-6 191 125)" />
      <text x={191} y={128} textAnchor="middle" fontSize={6} fill="#166534" transform="rotate(-6 191 125)">{tt("✓ signed", "✓ unterschrieben")}</text>
      {/* researcher with the live view */}
      <rect x={222} y={56} width={70} height={46} rx={3} fill="#1E293B" />
      <rect x={226} y={60} width={62} height={38} fill="#FFFFFF" />
      <rect x={226} y={60} width={62} height={6} fill="#0F766E" />
      <rect x={230} y={70} width={28} height={14} fill="#CCFBF1" />
      <circle cx={gx} cy={gy} r={4} fill="#DC2626" fillOpacity={0.6} />
      <polygon points="216,102 298,102 304,108 210,108" fill="#94A3B8" />
      <circle cx={324} cy={70} r={16} fill="#F2C9A0" />
      <path d="M309 66 Q312 50 326 52 Q340 54 340 66 Q330 60 318 62 Z" fill="#9CA3AF" />
      <circle cx={312} cy={69} r={1.8} fill="#111827" />
      <path d="M326 87 L330 130" stroke="#0F766E" strokeWidth={17} strokeLinecap="round" />
      <polyline points="322,98 302,112 290,106" stroke="#0F766E" strokeWidth={7} fill="none" strokeLinecap="round" />
      {!small && (
        <g fontSize={7.5} fill="#334155">
          <text x={160} y={115}>{tt("eye-tracker (infrared)", "Eye-Tracker (Infrarot)")}</text>
          <text x={40} y={150} textAnchor="middle">{tt("volunteer 3 of 8", "Freiwillige 3 von 8")}</text>
          <text x={300} y={150} textAnchor="middle">{tt("researcher: live gaze", "Forscher: Blick live")}</text>
          <text x={180} y={16} textAnchor="middle" fontWeight={700} fill="#0F766E">{tt("UX lab · 30 minutes · only during the test", "UX-Labor · 30 Minuten · nur während des Tests")}</text>
        </g>
      )}
    </svg>
  );
}

/** The recording replayed on the prototype: the gaze searches at the bottom, the button sits at the top right (old) or at the bottom (new). */
function ReplayB() {
  const [layout, setLayout] = useState<"old" | "new">("old");
  const [i, setI] = useState(-1);
  const timer = useRef<number | null>(null);
  const path = layout === "old" ? PATH_OLD : PATH_NEW;
  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);
  const play = () => {
    if (timer.current) window.clearInterval(timer.current);
    setI(0);
    let k = 0;
    timer.current = window.setInterval(() => {
      k += 1;
      setI(k);
      if (k >= path.length - 1 && timer.current) window.clearInterval(timer.current);
    }, reduced() ? 60 : 650);
  };
  const ended = i >= path.length - 1;
  const btn = layout === "old" ? { x: 70, y: 13, w: 26, h: 8 } : { x: 70, y: 84, w: 26, h: 9 };
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <Chip on={layout === "old"} onClick={() => { setLayout("old"); setI(-1); }}>{tt("Prototype 1: “Next lesson” at the top right", "Prototyp 1: „Nächste Lektion“ oben rechts")}</Chip>
        <Chip on={layout === "new"} onClick={() => { setLayout("new"); setI(-1); }}>{tt("Prototype 2: at the bottom", "Prototyp 2: unten")}</Chip>
        <button type="button" onClick={play} className="min-h-[36px] rounded bg-[#0F766E] px-3 text-[12px] font-semibold text-white">{tt("▶ Replay the gaze", "▶ Blick abspielen")}</button>
      </div>
      <div className="relative mx-auto aspect-[16/10] w-full max-w-[460px] overflow-hidden rounded border border-line bg-white text-[10px] text-[#1F2937]" role="img" aria-label={layout === "old" ? tt("The prototype with the Next lesson button at the top right; the recorded gaze searches the bottom of the page", "Der Prototyp mit dem Button Nächste Lektion oben rechts; der aufgezeichnete Blick sucht unten auf der Seite") : tt("The prototype with the Next lesson button at the bottom; the recorded gaze reaches it", "Der Prototyp mit dem Button Nächste Lektion unten; der aufgezeichnete Blick erreicht ihn")}>
        <div className="absolute inset-x-0 top-0 flex h-[11%] items-center bg-[#0F766E] px-2 font-bold text-white">{tt("LearningPulse · Lesson 7", "LearningPulse · Lektion 7")}</div>
        <div className="absolute left-[4%] top-[24%] h-[34%] w-[48%] rounded bg-[#CCFBF1] p-1">{tt("▶ Video: fractions", "▶ Video: Brüche")}</div>
        <div className="absolute left-[56%] top-[24%] w-[40%] space-y-1">{[90, 80, 85, 60].map((w) => <div key={w} className="h-1.5 rounded bg-[#CBD5E1]" style={{ width: `${w}%` }} />)}</div>
        <div className="absolute left-[4%] top-[64%] w-[60%] text-[9.5px]">{tt("Exercise: shade ¾ of the circle.", "Übung: Färben Sie ¾ des Kreises.")}</div>
        <div className="absolute flex items-center justify-center rounded bg-[#F59E0B] font-semibold text-white" style={{ left: `${btn.x}%`, top: `${btn.y}%`, width: `${btn.w}%`, height: `${btn.h}%` }}>{tt("Next lesson →", "Nächste Lektion →")}</div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          {i >= 1 && <polyline points={path.slice(0, i + 1).map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#DC2626" strokeWidth={0.6} strokeOpacity={0.7} vectorEffect="non-scaling-stroke" />}
        </svg>
        {i >= 0 && path.slice(0, i + 1).map((p, k) => (
          <span key={k} className={clsx("absolute flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[8px] font-bold text-white", k === i ? "bg-[#DC2626]" : "bg-[#DC2626]/50")} style={{ left: `${p.x}%`, top: `${p.y}%` }}>{k + 1}</span>
        ))}
      </div>
      <p aria-live="polite" className="text-[12px] text-[#334155]">
        {i < 0 ? tt("Press replay: each red dot is a place where the volunteer's eyes stopped, in order.", "Drücken Sie Abspielen: Jeder rote Punkt ist eine Stelle, an der die Augen der Freiwilligen stehen blieben, der Reihe nach.") : !ended ? tt(`Fixation ${i + 1} of ${path.length} …`, `Fixation ${i + 1} von ${path.length} …`) : layout === "old" ? tt("Her eyes search the bottom of the page and never reach the button at the top right. Afterwards she says: “I looked for it at the bottom.” 6 of the 8 volunteers did the same.", "Ihre Augen suchen unten auf der Seite und erreichen den Button oben rechts nie. Danach sagt sie: „Ich habe ihn unten gesucht.“ 6 der 8 Freiwilligen taten dasselbe.") : tt("Her eyes reach the button where she expects it. The team will test this again with 5 people before deciding.", "Ihre Augen erreichen den Button dort, wo sie ihn erwartet. Das Team testet das noch einmal mit 5 Personen, bevor es entscheidet.")}
      </p>
    </div>
  );
}

/** Variant B: the lab scene, a plain explanation and the replay on the prototype; the study record follows below it. */
export function LabStudyB({ record }: { record: ReactNode }) {
  const t = useClock(500);
  return (
    <div className="space-y-2">
      <div className="rounded-lg border border-[#99F6E4] bg-[#F0FDFA] p-2.5 text-[12.5px] text-[#134E4A]">
        <p className="font-semibold">{tt("What happens in real life: a test in the UX lab, not in the product", "Was im echten Leben passiert: ein Test im UX-Labor, nicht im Produkt")}</p>
        <p className="text-[12px]">{tt("A volunteer sits at a monitor for about 30 minutes. A small bar under the screen shines invisible infrared light at her eyes and calculates where on the screen she looks. A researcher watches the gaze point live and asks her questions afterwards. When she goes home, nothing measures her.", "Eine Freiwillige sitzt etwa 30 Minuten an einem Monitor. Eine kleine Leiste unter dem Bildschirm leuchtet mit unsichtbarem Infrarotlicht auf ihre Augen und berechnet, wohin sie auf dem Bildschirm schaut. Ein Forscher sieht den Blickpunkt live und befragt sie danach. Wenn sie nach Hause geht, misst sie nichts mehr.")}</p>
      </div>
      <div className="overflow-hidden rounded-lg border border-line bg-white"><SceneB t={t} /></div>
      <ReplayB />
      {record}
    </div>
  );
}

/* ================================================================== Variant C · watching brain-computer interfaces */

/** The research lab: a volunteer in an EEG cap with many electrodes, the cable to the amplifier and the computer that tries to read a command. */
export function SceneC({ cursor, active, pulse = 0, implant = false, small = false }: { cursor: number; active: boolean; pulse?: number; implant?: boolean; small?: boolean }) {
  const caps = Array.from({ length: 14 }, (_, i) => {
    const a = Math.PI * (0.12 + (0.62 * (i % 7)) / 6);
    const r = i < 7 ? 22 : 13;
    return { x: 70 - Math.cos(a) * r, y: 72 - Math.sin(a) * r };
  });
  return (
    <svg viewBox="0 0 360 170" role={small ? undefined : "img"} aria-hidden={small || undefined} aria-label={small ? undefined : implant ? tt("A patient in a clinical study with a small implant on the brain, connected wirelessly to a computer", "Ein Patient in einer klinischen Studie mit einem kleinen Implantat am Gehirn, drahtlos mit einem Computer verbunden") : tt("A research volunteer wears an EEG cap with many electrodes; a cable runs to an amplifier and a computer, where a cursor is to move left or right", "Ein Proband trägt eine EEG-Haube mit vielen Elektroden; ein Kabel führt zu einem Verstärker und einem Computer, auf dem sich ein Cursor nach links oder rechts bewegen soll")} className="h-auto w-full">
      <rect x={0} y={0} width={360} height={170} fill="#EFF6FF" />
      <rect x={110} y={128} width={240} height={7} fill="#1E3A5F" fillOpacity={0.35} />
      {/* volunteer */}
      <circle cx={70} cy={74} r={24} fill="#E8B58C" />
      <circle cx={88} cy={74} r={2} fill="#111827" />
      <path d="M92 80 L97 86 L91 88" fill="#E8B58C" stroke="#C98F62" />
      <path d="M66 98 L60 160" stroke="#475569" strokeWidth={20} strokeLinecap="round" />
      {implant ? (
        <g>
          <path d="M48 66 Q70 40 92 62" stroke="#94A3B8" strokeWidth={2} fill="none" strokeDasharray="3 2" />
          <rect x={64} y={51} width={12} height={6} rx={2} fill="#1E3A5F" />
          <path d="M82 50 q8 -8 16 0 M86 46 q4 -5 8 0" stroke="#2563EB" fill="none" className={small ? "" : "motion-safe:animate-pulse"} />
        </g>
      ) : (
        <g>
          <path d="M46 72 Q48 44 70 46 Q92 46 94 70 Q70 62 46 72 Z" fill="#CBD5E1" stroke="#64748B" />
          {caps.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r={2.4} fill={active && i % 3 === pulse % 3 ? "#F59E0B" : "#1E3A5F"} />)}
          <path d="M48 74 C30 90 30 120 120 122" stroke="#1E293B" strokeWidth={3} fill="none" />
        </g>
      )}
      {/* amplifier */}
      {!implant && (
        <g>
          <rect x={118} y={108} width={36} height={20} rx={2} fill="#1E293B" />
          <text x={136} y={121} textAnchor="middle" fontSize={7} fill="#FFFFFF">{tt("AMP", "VERST.")}</text>
          <line x1={154} y1={118} x2={196} y2={118} stroke="#1E293B" strokeWidth={2} />
        </g>
      )}
      {/* computer with brain waves and the cursor task */}
      <rect x={196} y={36} width={130} height={86} rx={3} fill="#1E293B" />
      <rect x={200} y={40} width={122} height={78} fill="#FFFFFF" />
      {[0, 1, 2].map((r) => (
        <polyline key={r} points={Array.from({ length: 30 }, (_, i) => `${204 + i * 4},${50 + r * 9 + Math.sin(i * (0.8 + r * 0.4) + (active ? r : 0)) * (active ? 3.5 : 2)}`).join(" ")} fill="none" stroke="#2563EB" strokeWidth={0.8} />
      ))}
      <rect x={206} y={84} width={22} height={22} rx={2} fill="none" stroke="#16A34A" strokeWidth={1.5} />
      <text x={217} y={98} textAnchor="middle" fontSize={8} fill="#16A34A">◀</text>
      <rect x={294} y={84} width={22} height={22} rx={2} fill="none" stroke="#16A34A" strokeWidth={1.5} />
      <text x={305} y={98} textAnchor="middle" fontSize={8} fill="#16A34A">▶</text>
      <circle cx={261 + cursor * 40} cy={95} r={6} fill="#F59E0B" className="motion-safe:transition-all motion-safe:duration-700" />
      <rect x={252} y={122} width={18} height={6} fill="#475569" />
      {!small && (
        <g fontSize={7.5} fill="#334155">
          <text x={70} y={30} textAnchor="middle">{implant ? tt("implant (surgery, clinical studies)", "Implantat (Operation, klinische Studien)") : tt("EEG cap, 32 electrodes + gel", "EEG-Haube, 32 Elektroden + Gel")}</text>
          {!implant && <text x={136} y={142} textAnchor="middle">{tt("amplifier", "Verstärker")}</text>}
          <text x={261} y={30} textAnchor="middle">{tt("computer tries to read a command", "Computer versucht, einen Befehl zu lesen")}</text>
        </g>
      )}
    </svg>
  );
}

const STEPS_C = () => [
  [tt("🧠 Imagine", "🧠 Vorstellen"), tt("The person imagines moving the left or right hand.", "Die Person stellt sich vor, die linke oder rechte Hand zu bewegen.")],
  [tt("⚡ Electrodes", "⚡ Elektroden"), tt("Sensors on the scalp pick up a few millionths of a volt.", "Sensoren auf der Kopfhaut messen wenige Millionstel Volt.")],
  [tt("📶 Amplifier", "📶 Verstärker"), tt("The tiny signal is made stronger and cleaned of noise.", "Das winzige Signal wird verstärkt und von Störungen bereinigt.")],
  [tt("💻 Decoding", "💻 Dekodieren"), tt("Software guesses the intended command from the pattern.", "Software errät aus dem Muster den gemeinten Befehl.")],
  [tt("🎯 Action", "🎯 Aktion"), tt("The cursor moves, if the guess is right.", "Der Cursor bewegt sich, wenn die Vermutung stimmt.")],
];
/** Made-up outcomes, close to what non-invasive lab BCIs show: often right, sometimes wrong, sometimes unsure. */
const OUTCOMES: ("ok" | "wrong" | "unsure")[] = ["ok", "wrong", "ok", "unsure", "ok", "ok", "wrong"];

/** Variant C: the research lab, the steps from brain to action played by the learner, and the technology radar the team keeps. */
export function BciWatchC({ radar }: { radar: ReactNode }) {
  const [implant, setImplant] = useState(false);
  const [step, setStep] = useState(-1);
  const [cursor, setCursor] = useState(0);
  const [log, setLog] = useState<{ want: "L" | "R"; got: "L" | "R" | "?"; sec: string }[]>([]);
  const timer = useRef<number | null>(null);
  const tries = useRef(0);
  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);
  const tryIt = (want: "L" | "R") => {
    if (timer.current) window.clearInterval(timer.current);
    setCursor(0);
    let k = 0;
    setStep(0);
    timer.current = window.setInterval(() => {
      k += 1;
      if (k < 5) return setStep(k);
      if (timer.current) window.clearInterval(timer.current);
      const n = tries.current++;
      const o = OUTCOMES[n % OUTCOMES.length];
      const got = o === "unsure" ? "?" : o === "ok" ? want : want === "L" ? "R" : "L";
      setCursor(got === "L" ? -1 : got === "R" ? 1 : 0);
      setLog((l) => [...l, { want, got, sec: (2 + ((n * 7) % 10) / 10).toFixed(1) }]);
      setStep(5);
    }, reduced() ? 80 : 550);
  };
  const ok = log.filter((x) => x.want === x.got).length;
  const last = log[log.length - 1];
  const dir = (d: "L" | "R" | "?") => (d === "L" ? tt("left", "links") : d === "R" ? tt("right", "rechts") : tt("no clear signal", "kein klares Signal"));
  return (
    <div className="space-y-2">
      <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] p-2.5 text-[12.5px] text-[#1E3A5F]">
        <p className="font-semibold">{tt("What a brain-computer interface (BCI) is, in real life", "Was ein Brain-Computer-Interface (BCI) im echten Leben ist")}</p>
        <p className="text-[12px]">{tt("A BCI tries to turn brain signals directly into a command, without hands or voice. Today this happens mainly in research labs: a volunteer wears a cap with many electrodes and gel, sits still, and tries to move a cursor only by imagining a movement. It is slow and often wrong. In variant C, LearningPulse does not build this; the team only follows the research.", "Ein BCI versucht, Hirnsignale direkt in einen Befehl umzuwandeln, ohne Hände oder Stimme. Heute geschieht das vor allem in Forschungslaboren: Ein Proband trägt eine Haube mit vielen Elektroden und Gel, sitzt still und versucht, einen Cursor nur durch eine vorgestellte Bewegung zu steuern. Das ist langsam und oft falsch. In Variante C baut LearningPulse das nicht; das Team verfolgt nur die Forschung.")}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <Chip on={!implant} onClick={() => setImplant(false)}>{tt("EEG cap (outside the head)", "EEG-Haube (außen am Kopf)")}</Chip>
        <Chip on={implant} onClick={() => setImplant(true)}>{tt("Implant (inside, medical studies only)", "Implantat (innen, nur medizinische Studien)")}</Chip>
      </div>
      <div className="overflow-hidden rounded-lg border border-line bg-white"><SceneC cursor={cursor} active={step >= 0 && step < 5} pulse={step} implant={implant} /></div>
      {implant && <p className="rounded border border-[#FDE68A] bg-[#FFFBEB] px-2 py-1 text-[12px]">{tt("Implants are placed by surgery and are tested in clinical studies, for example with paralysed patients. They read signals more precisely, but they are a medical treatment, never an option for a learning app.", "Implantate werden operativ eingesetzt und in klinischen Studien getestet, zum Beispiel mit gelähmten Patienten. Sie lesen Signale genauer, sind aber eine medizinische Behandlung, nie eine Option für eine Lern-App.")}</p>}
      <div className="space-y-1.5 rounded-lg border border-line bg-white p-2.5 text-[12px]">
        <p className="font-semibold">{tt("Try it as the volunteer: imagine a movement and watch the steps", "Probieren Sie es als Proband: Stellen Sie sich eine Bewegung vor und verfolgen Sie die Schritte")}</p>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => tryIt("L")} className="min-h-[36px] rounded bg-[#1E3A5F] px-3 text-[12px] font-semibold text-white">{tt("Imagine moving the left hand", "Linke Hand bewegen vorstellen")}</button>
          <button type="button" onClick={() => tryIt("R")} className="min-h-[36px] rounded bg-[#1E3A5F] px-3 text-[12px] font-semibold text-white">{tt("Imagine moving the right hand", "Rechte Hand bewegen vorstellen")}</button>
        </div>
        <ol className="grid gap-1 sm:grid-cols-5">
          {STEPS_C().map(([h, d], k) => (
            <li key={h} className={clsx("rounded border p-1.5 text-[11px] motion-safe:transition-colors", step === k ? "border-[#F59E0B] bg-[#FEF3C7]" : step > k ? "border-[#BFDBFE] bg-[#EFF6FF]" : "border-line bg-paper")}>
              <b>{h}</b>
              <br />
              {d}
            </li>
          ))}
        </ol>
        <p aria-live="polite" className="text-[#334155]">
          {last && step === 5 ? tt(`You imagined: ${dir(last.want)} · the computer read: ${dir(last.got)} · ${last.sec} s · right so far: ${ok} of ${log.length}`, `Sie stellten sich vor: ${dir(last.want)} · der Computer las: ${dir(last.got)} · ${last.sec.replace(".", ",")} s · bisher richtig: ${ok} von ${log.length}`) : step >= 0 ? tt("Reading the signal …", "Signal wird gelesen …") : tt("Press a button. Try it several times.", "Drücken Sie einen Button. Probieren Sie es mehrmals.")}
        </p>
        {log.length >= 3 && <p className="text-[11.5px] text-[#475569]">{tt("A few seconds per command, and not every command is read correctly, after half an hour of setting up. That is why variant C only watches the technology.", "Einige Sekunden pro Befehl, und nicht jeder Befehl wird richtig gelesen, nach einer halben Stunde Vorbereitung. Deshalb beobachtet Variante C die Technologie nur.")}</p>}
      </div>
      <p className="text-[11.5px] font-semibold text-[#334155]">{tt("What the LearningPulse team does in variant C: it keeps a technology radar.", "Was das LearningPulse-Team in Variante C tut: Es führt einen Technologie-Radar.")}</p>
      <Radar />
      {radar}
    </div>
  );
}

/** A technology radar: rings from “use now” (centre) to “watch” (outside); the sweep turns, each blip says where a technology stands. */
function Radar() {
  const [sel, setSel] = useState("bci");
  const blips = [
    { id: "cam", x: 140, y: 66, ring: tt("Assess", "Prüfen"), name: tt("Webcam eye-tracking", "Webcam-Eye-Tracking"), note: tt("Could make remote prototype tests cheaper; first check how precise it is at home.", "Könnte Prototyp-Tests aus der Ferne günstiger machen; zuerst prüfen, wie genau es zu Hause ist.") },
    { id: "eeg", x: 36, y: 42, ring: tt("Watch", "Beobachten"), name: tt("Consumer EEG headbands", "EEG-Stirnbänder für Verbraucher"), note: tt("Cheap and available, but it is unclear whether the numbers mean anything for learning.", "Günstig und erhältlich, aber unklar, ob die Zahlen für das Lernen etwas bedeuten.") },
    { id: "bci", x: 30, y: 128, ring: tt("Watch", "Beobachten"), name: tt("BCIs for learning", "BCIs für das Lernen"), note: tt("Research only. Read two papers per quarter, review in 6 months; no product change.", "Nur Forschung. Zwei Studien pro Quartal lesen, in 6 Monaten neu prüfen; keine Produktänderung.") },
  ];
  const cur = blips.find((b) => b.id === sel) ?? blips[0];
  return (
    <div className="grid items-center gap-2 rounded-lg border border-line bg-white p-2.5 text-[12px] sm:grid-cols-[180px_1fr]">
      <svg viewBox="0 0 180 180" role="img" aria-label={tt("A technology radar with four rings: use, try, assess and watch from the centre outwards; three technologies are marked", "Ein Technologie-Radar mit vier Ringen: Nutzen, Ausprobieren, Prüfen und Beobachten von innen nach außen; drei Technologien sind markiert")} className="h-auto w-full max-w-[180px]">
        {[84, 64, 44, 22].map((r, i) => <circle key={r} cx={90} cy={90} r={r} fill={["#EFF6FF", "#DBEAFE", "#BFDBFE", "#93C5FD"][i]} stroke="#FFFFFF" />)}
        <g style={{ transformOrigin: "90px 90px", transformBox: "view-box", animationDuration: "6s" }} className="motion-safe:animate-spin">
          <path d="M90 90 L90 6 A84 84 0 0 1 150 31 Z" fill="#1E3A5F" fillOpacity={0.12} />
          <line x1={90} y1={90} x2={90} y2={6} stroke="#1E3A5F" strokeOpacity={0.5} />
        </g>
        {[[tt("use", "nutzen"), 90], [tt("try", "testen"), 50], [tt("assess", "prüfen"), 30], [tt("watch", "beobachten"), 10]].map(([l, y]) => (
          <text key={String(l)} x={90} y={Number(y) === 90 ? 93 : Number(y)} textAnchor="middle" fontSize={7} fill="#1E3A5F">{l}</text>
        ))}
        {blips.map((b) => (
          <g key={b.id} role="button" tabIndex={0} aria-label={b.name} onClick={() => setSel(b.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSel(b.id)} className="cursor-pointer">
            <circle cx={b.x} cy={b.y} r={sel === b.id ? 7 : 5.5} fill={sel === b.id ? "#F59E0B" : "#1E3A5F"} stroke="#FFFFFF" strokeWidth={1.5} />
          </g>
        ))}
      </svg>
      <div className="space-y-1" aria-live="polite">
        <div className="flex flex-wrap gap-1">
          {blips.map((b) => <Chip key={b.id} on={sel === b.id} onClick={() => setSel(b.id)}>{b.name}</Chip>)}
        </div>
        <p><b>{cur.name}</b> · {tt("ring", "Ring")}: {cur.ring}</p>
        <p>{cur.note}</p>
      </div>
    </div>
  );
}
