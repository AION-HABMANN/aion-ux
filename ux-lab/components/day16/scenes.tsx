"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import { Bubble, Chip, LabHeatScene, Person, RealLife, SceneFrame, SysVsReal, reduced, useClock } from "@/components/sim/sceneKit";
import { tt } from "@/lib/lang";

/**
 * Day 16 · the real-scene standard (user rule 2026-11-27, from Day 15 Block 1.2). Block 1.1: each RealityFlow prototype as the person using it, once in the demo
 * room and once in a real work situation, and the interaction analysis as a technician with eye-tracking glasses and a heart-rate strap whose "load index" cannot
 * tell a seized valve from an angry customer. Block 1.2: each FutureInteraction Hub option as twelve months of what lands where in the company. Block 2.1: the
 * three NextWorld prototypes in use. Drawn and made up; no camera or sensor is used.
 */

/* ------------------------------------------------------------------ shared drawing */

/** The generic service device: display, hatch (open or shut), two valves and a pipe. */
function Device({ x, y, open = false }: { x: number; y: number; open?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={60} height={90} rx={3} fill="#CBD5E1" stroke="#94A3B8" />
      <rect x={x + 12} y={y + 8} width={36} height={14} rx={2} fill="#6D28D9" />
      <text x={x + 30} y={y + 18} textAnchor="middle" fontSize={5.5} fill="#FFFFFF">{tt("SERVICE", "SERVICE")}</text>
      {open ? <polygon points={`${x + 50},${y + 40} ${x + 72},${y + 34} ${x + 72},${y + 72} ${x + 50},${y + 66}`} fill="#E2E8F0" stroke="#94A3B8" /> : <rect x={x + 10} y={y + 40} width={40} height={26} fill="#E2E8F0" stroke="#94A3B8" />}
      {open && <rect x={x + 10} y={y + 40} width={40} height={26} fill="#334155" />}
      <circle cx={x + 18} cy={y + 80} r={6} fill="#64748B" />
      <circle cx={x + 42} cy={y + 80} r={6} fill="#64748B" />
      <rect x={x + 60} y={y + 10} width={6} height={70} fill="#94A3B8" />
    </g>
  );
}

/** The training machine (gantry) in the VR view; the newer real model has a second head and a guard in another colour. */
function Machine({ x, y, s = 1, newer = false }: { x: number; y: number; s?: number; newer?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={0} y={40} width={90} height={30} rx={3} fill={newer ? "#0E7490" : "#64748B"} />
      <rect x={6} y={0} width={8} height={42} fill="#475569" />
      <rect x={76} y={0} width={8} height={42} fill="#475569" />
      <rect x={4} y={0} width={82} height={8} fill="#334155" />
      <rect x={34} y={8} width={14} height={14} fill="#F59E0B" />
      {newer && <rect x={56} y={8} width={12} height={14} fill="#F59E0B" />}
      <rect x={8} y={58} width={74} height={8} fill={newer ? "#FACC15" : "#94A3B8"} />
    </g>
  );
}

const Pill = ({ x, y, text, warn = false }: { x: number; y: number; text: string; warn?: boolean }) => (
  <g>
    <rect x={x} y={y} width={text.length * 3.6 + 8} height={11} rx={5.5} fill={warn ? "#FEF3C7" : "#FFFFFF"} stroke={warn ? "#F59E0B" : "#0E7490"} />
    <text x={x + 4} y={y + 8} fontSize={6.5} fontWeight={700} fill={warn ? "#92400E" : "#0E7490"}>{text}</text>
  </g>
);

/* ------------------------------------------------------------------ Block 1.1 · RealityFlow */

export type Proto = "ar" | "train" | "neuro";

/** The AR service guide or the training module, in the demo room or in a real work situation. */
export function RealityRoom({ proto, real, t, small = false }: { proto: "ar" | "train"; real: boolean; t: number; small?: boolean }) {
  const label =
    proto === "ar"
      ? real
        ? tt("A technician in a helmet and gloves kneels at the service device with the hatch open, holding a phone that has lost tracking; the machine is loud and a customer waits", "Ein Techniker mit Helm und Handschuhen kniet am Servicegerät mit offener Klappe und hält ein Handy, das das Tracking verloren hat; die Maschine ist laut, und ein Kunde wartet")
        : tt("In a bright demo room a presenter holds a tablet in front of a clean service device; AR labels float over its parts and visitors applaud", "In einem hellen Vorführraum hält ein Präsentator ein Tablet vor ein sauberes Servicegerät; AR-Hinweise schweben über den Teilen, und Besucher klatschen")
      : real
        ? tt("A trainee with a VR headset feels dizzy after twenty minutes; the real machine on the shop floor is a newer model than the one in VR", "Eine Auszubildende mit VR-Brille fühlt sich nach zwanzig Minuten schwindlig; die echte Maschine in der Halle ist ein neueres Modell als die in VR")
        : tt("A trainee with a VR headset and two controllers in a quiet room; a bubble shows the virtual machine she sees", "Eine Auszubildende mit VR-Brille und zwei Controllern in einem ruhigen Raum; eine Blase zeigt die virtuelle Maschine, die sie sieht");
  return (
    <svg viewBox="0 0 360 180" role={small ? undefined : "img"} aria-hidden={small || undefined} aria-label={small ? undefined : label} className="h-auto w-full">
      <rect width={360} height={180} fill={real ? "#E2E8F0" : "#F0F9FF"} />
      {real && <g>{Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 20} y={170} width={10} height={10} fill={i % 2 ? "#111827" : "#FACC15"} />)}</g>}
      {proto === "ar" && !real && (
        <g>
          <polygon points="250,0 205,170 300,170" fill="#FDE047" fillOpacity={0.18} />
          <Device x={222} y={70} />
          <Person x={150} y={78} face={1} pose="stand" shirt="#0E7490" hand={{ x: 186, y: 88 }} hand2={{ x: 184, y: 96 }} />
          <rect x={182} y={70} width={22} height={32} rx={2} fill="#1E293B" />
          <rect x={184} y={72} width={18} height={28} fill="#E0F2FE" />
          <Pill x={232} y={58} text={tt("1 Check the display", "1 Anzeige prüfen")} />
          <Pill x={290} y={104} text={tt("2 Open the hatch", "2 Klappe öffnen")} />
          <Pill x={290} y={140} text={tt("3 Close valves", "3 Ventile schließen")} />
          {[24, 48, 72, 96].map((cx, i) => <circle key={cx} cx={cx} cy={160 - (i % 2) * 4} r={9} fill="#94A3B8" />)}
          <text x={40} y={136} fontSize={11}>{t % 2 ? "👏" : "👏👏"}</text>
          <Bubble x={8} y={108} w={110} text={tt("“The future of service!”", "„Die Zukunft des Service!“")} tail="none" />
        </g>
      )}
      {proto === "ar" && real && (
        <g>
          <Device x={226} y={66} open />
          {[0, 1, 2].map((i) => <path key={i} d={`M${298 + i * 8} ${92 - i * 4} q6 12 0 24`} stroke="#64748B" strokeWidth={1.4} fill="none" />)}
          <text x={300} y={84} fontSize={8} fontWeight={700} fill="#475569">{tt("85 dB", "85 dB")}</text>
          <Person x={182} y={104} face={1} pose="kneel" gear={["helmet"]} shirt="#EA580C" hand={{ x: 210, y: 96 }} hand2={{ x: 216, y: 104 }} />
          <circle cx={216} cy={104} r={5} fill="#334155" />
          <rect x={206} y={80} width={12} height={20} rx={2} fill="#111827" />
          <rect x={207.5} y={82} width={9} height={15} fill={t % 2 ? "#FEE2E2" : "#FEF3C7"} />
          <text x={212} y={92} textAnchor="middle" fontSize={7}>⚠</text>
          <Pill x={150} y={50} text={tt("⚠ Tracking lost: hatch open", "⚠ Tracking verloren: Klappe offen")} warn />
          {t % 2 === 0 && <text x={14} y={120} fontSize={7.5} fontWeight={700} fill="#B91C1C">{tt("✗ tap not detected (gloves)", "✗ Tippen nicht erkannt (Handschuhe)")}</text>}
          <Person x={334} y={70} face={-1} pose="stand" shirt="#475569" hair="#1F2937" />
          <Bubble x={236} y={14} w={118} text={tt("“How long will this take?”", "„Wie lange dauert das noch?“")} tail="right" />
          <text x={262} y={46} fontSize={8} fontWeight={700} fill="#334155">{tt("⏱ waiting 25 min", "⏱ wartet 25 Min.")}</text>
        </g>
      )}
      {proto === "train" && (
        <g>
          <Person x={92} y={74} face={1} pose="stand" gear={["vr"]} shirt="#7C3AED" hand={{ x: 128, y: 92 }} hand2={{ x: 124, y: 104 }} dizzy={real} tilt={real ? 8 + Math.sin(t) * 6 : 0} />
          <rect x={124} y={86} width={8} height={12} rx={2} fill="#111827" />
          <rect x={120} y={98} width={8} height={12} rx={2} fill="#111827" />
          <path d="M120 50 Q150 30 178 40" stroke="#94A3B8" strokeDasharray="3 3" fill="none" />
          <rect x={178} y={16} width={170} height={96} rx={10} fill="#0F172A" />
          <text x={186} y={30} fontSize={7.5} fill="#BAE6FD">{tt("what she sees in the headset", "was sie in der Brille sieht")}</text>
          <Machine x={210} y={36} s={0.9} />
          {!real && <Pill x={200} y={92} text={tt("tap a part to learn it", "Teil antippen und lernen")} />}
          {real && (
            <g>
              <text x={186} y={106} fontSize={7} fill="#FCA5A5">{tt("VR model: 2021", "VR-Modell: 2021")}</text>
              <rect x={178} y={120} width={170} height={54} rx={6} fill="#FFFFFF" stroke="#CBD5E1" />
              <Machine x={186} y={126} s={0.6} newer />
              <text x={250} y={140} fontSize={7.5} fontWeight={700} fill="#0E7490">{tt("shop floor: model 2026", "Halle: Modell 2026")}</text>
              <text x={250} y={152} fontSize={7} fill="#334155">{tt("second head, new guard", "zweiter Kopf, neue Abdeckung")}</text>
              <text x={20} y={30} fontSize={9} fontWeight={700} fill="#7C3AED">{tt("⏱ 20:00", "⏱ 20:00")}</text>
              <Bubble x={6} y={150} w={100} text={tt("“I feel dizzy.”", "„Mir ist schwindlig.“")} tail="none" />
            </g>
          )}
          {!real && <text x={20} y={30} fontSize={8} fill="#334155">{tt("quiet training room", "ruhiger Schulungsraum")}</text>}
        </g>
      )}
    </svg>
  );
}

export const ROOM_TEXT = (proto: "ar" | "train", real: boolean) =>
  proto === "ar"
    ? real
      ? [tt("What happens in real life: a real service call", "Was im echten Leben passiert: ein echter Serviceeinsatz"), tt("The technician kneels at a loud machine in gloves and a helmet. The phone has to see the device to place the steps; with the hatch open it loses its place, and the gloves do not work on the touch screen. The customer is waiting.", "Der Techniker kniet mit Handschuhen und Helm an einer lauten Maschine. Das Handy muss das Gerät sehen, um die Schritte zu platzieren; mit offener Klappe verliert es den Halt, und die Handschuhe funktionieren auf dem Touchscreen nicht. Der Kunde wartet.")]
      : [tt("What happens in real life: the demo room", "Was im echten Leben passiert: der Vorführraum"), tt("A presenter holds a tablet in front of a clean device in bright light. The tablet's camera recognises the device and places the steps on its parts (augmented reality, AR). Visitors see it work perfectly once.", "Ein Präsentator hält ein Tablet vor ein sauberes Gerät in hellem Licht. Die Kamera des Tablets erkennt das Gerät und setzt die Schritte auf seine Teile (Augmented Reality, AR). Besucher sehen es einmal perfekt funktionieren.")]
    : real
      ? [tt("What happens in real life: after twenty minutes, and on the shop floor", "Was im echten Leben passiert: nach zwanzig Minuten und in der Halle"), tt("The eyes see movement in the headset while the body stands still; some people get dizzy (motion sickness). And the machine trainees will work on is a newer model than the 3D one they practised on.", "Die Augen sehen in der Brille Bewegung, während der Körper stillsteht; manchen Menschen wird schwindlig (Motion Sickness). Und die Maschine, an der die Auszubildenden arbeiten werden, ist ein neueres Modell als das 3D-Modell, an dem sie geübt haben.")]
      : [tt("What happens in real life: the training room", "Was im echten Leben passiert: der Schulungsraum"), tt("A trainee wears a virtual reality (VR) headset that fills her whole view, and holds two controllers. She walks around a virtual machine and taps a part to learn it, in a quiet room.", "Eine Auszubildende trägt eine Virtual-Reality-Brille (VR), die ihr ganzes Sichtfeld füllt, und hält zwei Controller. Sie geht um eine virtuelle Maschine herum und tippt ein Teil an, um es zu lernen, in einem ruhigen Raum.")];

/** The AR guide or the training module as a scene with its plain words. */
export function RealityScene({ proto, real }: { proto: "ar" | "train"; real: boolean }) {
  const t = useClock(800);
  const [title, body] = ROOM_TEXT(proto, real);
  return (
    <div className="space-y-2">
      <RealLife title={title} tone="cyan">{body}</RealLife>
      <SceneFrame><RealityRoom proto={proto} real={real} t={t} /></SceneFrame>
    </div>
  );
}

type Cause = "routine" | "valve" | "customer" | "both";
const LOAD: Record<Cause, { bpm: number; index: number }> = { routine: { bpm: 78, index: 38 }, valve: { bpm: 118, index: 86 }, customer: { bpm: 121, index: 88 }, both: { bpm: 132, index: 94 } };

/** The interaction analysis: a technician with eye-tracking glasses and a heart-rate strap at the device; the learner chooses what really causes the load. */
export function LoadScene({ cause, t, small = false }: { cause: Cause; t: number; small?: boolean }) {
  const valve = cause === "valve" || cause === "both";
  const angry = cause === "customer" || cause === "both";
  const jx = valve ? Math.sin(t * 2.3) * 3 : 0;
  return (
    <svg viewBox="0 0 360 180" role={small ? undefined : "img"} aria-hidden={small || undefined} aria-label={small ? undefined : tt("A technician with eye-tracking glasses and a heart-rate chest strap works at the service device; depending on the choice a valve is stuck or a customer shouts", "Ein Techniker mit Eye-Tracking-Brille und Brustgurt für den Puls arbeitet am Servicegerät; je nach Wahl klemmt ein Ventil oder ein Kunde schimpft")} className="h-auto w-full">
      <rect width={360} height={180} fill="#E2E8F0" />
      <Device x={206} y={66} open />
      <Person x={172} y={104} face={1} pose="kneel" gear={["glasses", "strap"]} shirt="#EA580C" brows={valve || angry} hand={{ x: 222 + jx, y: 146 }} hand2={{ x: 226 + jx, y: 150 }} />
      <rect x={218 + jx} y={140} width={20} height={4} rx={1} fill="#475569" transform={`rotate(${valve ? -20 + jx * 4 : -10} ${228 + jx} 142)`} />
      {valve && <text x={240} y={168} fontSize={7.5} fontWeight={700} fill="#B91C1C">{tt("valve stuck", "Ventil klemmt")}</text>}
      {(valve || angry) && <text x={150} y={56} fontSize={9} fill="#38BDF8">💧</text>}
      <text x={150} y={130} fontSize={9} fill="#DC2626">{t % 2 ? "♥" : "♡"}</text>
      {angry && (
        <g>
          <Person x={330} y={70} face={-1} pose="stand" shirt="#475569" hair="#1F2937" skin="#F4A582" mouth={t % 2 ? "open" : "frown"} brows />
          <Bubble x={214} y={14} w={140} text={tt("“This is the third time this month!”", "„Das ist schon das dritte Mal diesen Monat!“")} tail="right" tone="#FEE2E2" />
        </g>
      )}
      {!small && (
        <g fontSize={7.5} fill="#334155">
          <text x={8} y={20} fontWeight={700} fill="#0E7490">{tt("real service call · technician C", "echter Serviceeinsatz · Techniker C")}</text>
          <text x={8} y={34}>{tt("eye-tracking glasses: a camera films the eyes", "Eye-Tracking-Brille: eine Kamera filmt die Augen")}</text>
          <text x={8} y={46}>{tt("chest strap: measures the heart rate", "Brustgurt: misst den Puls")}</text>
        </g>
      )}
    </svg>
  );
}

const CAUSE_TEXT = (): Record<Cause, [string, string]> => ({
  routine: [tt("Routine check", "Routineprüfung"), tt("A normal check. Calm heart rate, steady gaze.", "Eine normale Prüfung. Ruhiger Puls, ruhiger Blick.")],
  valve: [tt("Seized valve", "Festsitzendes Ventil"), tt("The valve is stuck and he has to force it. The work is hard, not the AR guide or the process.", "Das Ventil klemmt, und er muss es mit Kraft lösen. Schwer ist die Arbeit, nicht die AR-Anleitung oder der Ablauf.")],
  customer: [tt("Angry customer", "Verärgerter Kunde"), tt("A customer shouts at him. That is stress from a person, not from the task.", "Ein Kunde schimpft mit ihm. Das ist Stress durch einen Menschen, nicht durch die Aufgabe.")],
  both: [tt("Both at once", "Beides zugleich"), tt("Stuck valve and angry customer together.", "Klemmendes Ventil und verärgerter Kunde zusammen.")],
});

/** The interaction analysis prototype as a scene: choose the cause, read the index, compare. */
export function LoadAnalysis() {
  const [cause, setCause] = useState<Cause>("valve");
  const t = useClock(450);
  const l = LOAD[cause];
  const text = CAUSE_TEXT();
  return (
    <div className="space-y-2">
      <RealLife title={tt("What happens in real life: measuring technicians on real calls", "Was im echten Leben passiert: Techniker bei echten Einsätzen messen")} tone="cyan">
        {tt("Technicians wear eye-tracking glasses (a small camera films their eyes and what they look at) and a chest strap that measures their heart rate. The prototype turns both into one “load index” per technician. Consent: “covered by the employment contract (to be checked)”.", "Techniker tragen eine Eye-Tracking-Brille (eine kleine Kamera filmt ihre Augen und das, worauf sie schauen) und einen Brustgurt, der den Puls misst. Der Prototyp macht daraus einen „Belastungsindex“ pro Techniker. Einwilligung: „durch den Arbeitsvertrag abgedeckt (zu prüfen)“.")}
      </RealLife>
      <SceneFrame><LoadScene cause={cause} t={t} /></SceneFrame>
      <div className="space-y-1">
        <p className="text-[11.5px] font-semibold text-[#334155]">{tt("What really causes the load? Choose", "Was verursacht die Belastung wirklich? Wählen Sie")}</p>
        <div className="flex flex-wrap gap-1.5">{(Object.keys(text) as Cause[]).map((k) => <Chip key={k} on={cause === k} onClick={() => setCause(k)}>{text[k][0]}</Chip>)}</div>
      </div>
      <div className="flex flex-wrap items-center gap-3 rounded bg-white p-2 text-[12px] ring-1 ring-line">
        <span>{tt(`♥ ${l.bpm} bpm`, `♥ ${l.bpm} Schläge/Min.`)}</span>
        <span className="h-2.5 min-w-[120px] flex-1 overflow-hidden rounded bg-mist"><span className="block h-full rounded motion-safe:transition-all" style={{ width: `${l.index}%`, background: l.index > 80 ? "#DC2626" : "#0E7490" }} /></span>
        <span className="font-semibold">{tt(`load index ${l.index}`, `Belastungsindex ${l.index}`)}</span>
      </div>
      <SysVsReal sys={l.index > 80 ? tt(`Index ${l.index}: technician C is overloaded. The service process or the AR guide is too demanding.`, `Index ${l.index}: Techniker C ist überlastet. Der Serviceablauf oder die AR-Anleitung ist zu anspruchsvoll.`) : tt(`Index ${l.index}: normal.`, `Index ${l.index}: normal.`)} real={text[cause][1]} match={cause === "routine"} />
      {(cause === "valve" || cause === "customer") && <p className="text-[11.5px] text-[#475569]">{tt("Compare “Seized valve” with “Angry customer”: the index is almost the same. It cannot tell the two apart.", "Vergleichen Sie „Festsitzendes Ventil“ mit „Verärgerter Kunde“: Der Index ist fast gleich. Er kann beides nicht unterscheiden.")}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ Block 1.2 · FutureInteraction Hub: twelve months of each option */

type Kind = "launch" | "pilot" | "issue" | "gate" | "review" | "research" | "check";
type Ev = { m: number; area: number | null; label: string; kind: Kind };
const AREAS = () => [tt("Shop", "Shop"), tt("HR", "HR"), tt("App", "App"), tt("Kiosk", "Kiosk"), tt("Portal", "Portal"), tt("Stores", "Filialen")];
const KIND_CLS: Record<Kind, string> = {
  launch: "border-[#FCA5A5] bg-[#FEE2E2] text-[#7F1D1D]",
  pilot: "border-[#5EEAD4] bg-[#CCFBF1] text-[#134E4A]",
  issue: "border-[#F59E0B] bg-[#FEF3C7] text-[#78350F]",
  gate: "border-[#0F766E] bg-white text-[#0F766E]",
  review: "border-[#94A3B8] bg-white text-[#334155]",
  research: "border-[#CBD5E1] bg-[#F1F5F9] text-[#334155]",
  check: "border-[#86EFAC] bg-[#F0FDF4] text-[#14532D]",
};

const EVENTS = (o: "A" | "B" | "C"): Ev[] =>
  o === "A"
    ? [
        { m: 1, area: 0, label: tt("🚀 AR product preview", "🚀 AR-Produktvorschau"), kind: "launch" },
        { m: 1, area: 1, label: tt("🚀 VR onboarding", "🚀 VR-Onboarding"), kind: "launch" },
        { m: 1, area: 2, label: tt("🚀 Voice navigation", "🚀 Sprachnavigation"), kind: "launch" },
        { m: 2, area: 3, label: tt("🚀 Gesture menu", "🚀 Gestenmenü"), kind: "launch" },
        { m: 2, area: 2, label: tt("🚀 Mood-adaptive theme", "🚀 Stimmungsabhängiges Theme"), kind: "launch" },
        { m: 3, area: 4, label: tt("🚀 3D account overview", "🚀 3D-Kontoübersicht"), kind: "launch" },
        { m: 3, area: 5, label: tt("🚀 AR store map", "🚀 AR-Filialkarte"), kind: "launch" },
        { m: 4, area: 2, label: tt("⚠ two features, two different designs", "⚠ zwei Funktionen, zwei verschiedene Designs"), kind: "issue" },
        { m: 5, area: 3, label: tt("⚠ customers can't find the gesture", "⚠ Kunden finden die Geste nicht"), kind: "issue" },
        { m: 6, area: 1, label: tt("⚠ new staff feel sick in VR", "⚠ neuen Mitarbeitenden wird in VR übel"), kind: "issue" },
        { m: 7, area: null, label: tt("Ethics review starts, after launch", "Ethik-Prüfung beginnt, nach dem Start"), kind: "review" },
      ]
    : o === "B"
      ? [
          { m: 0, area: null, label: tt("✓ Ethics and data review before each pilot", "✓ Ethik- und Datenprüfung vor jedem Pilot"), kind: "check" },
          { m: 1, area: 0, label: tt("🧪 Pilot: AR product preview", "🧪 Pilot: AR-Produktvorschau"), kind: "pilot" },
          { m: 1, area: 2, label: tt("🧪 Pilot: voice navigation", "🧪 Pilot: Sprachnavigation"), kind: "pilot" },
          { m: 2, area: 0, label: tt("tests with customers at home", "Tests mit Kunden zu Hause"), kind: "research" },
          { m: 2, area: 2, label: tt("tests with users with low vision", "Tests mit sehbehinderten Nutzern"), kind: "research" },
          { m: 3, area: null, label: tt("◆ Gate, month 3: scale, change or stop?", "◆ Gate, Monat 3: skalieren, ändern oder stoppen?"), kind: "gate" },
          { m: 6, area: null, label: tt("◆ Gate, month 6: scale, change or stop?", "◆ Gate, Monat 6: skalieren, ändern oder stoppen?"), kind: "gate" },
          { m: 6, area: null, label: tt("Other ideas wait on the watch list", "Andere Ideen warten auf der Watchlist"), kind: "review" },
        ]
      : [
          { m: 2, area: null, label: tt("📚 Reading: spatial interfaces", "📚 Lesen: räumliche Interfaces"), kind: "research" },
          { m: 4, area: null, label: tt("🎤 Conference: neuro-adaptive UI", "🎤 Konferenz: neuroadaptive UI"), kind: "research" },
          { m: 6, area: null, label: tt("Review 1 of 2: keep watching", "Prüfung 1 von 2: weiter beobachten"), kind: "review" },
          { m: 8, area: null, label: tt("🔍 Competitor analysis: voice and gesture", "🔍 Wettbewerbsanalyse: Sprache und Geste"), kind: "research" },
          { m: 12, area: null, label: tt("Review 2 of 2", "Prüfung 2 von 2"), kind: "review" },
        ];

const OPTION_TEXT = (o: "A" | "B" | "C") =>
  o === "A"
    ? tt("Within one quarter, seven new ways of interacting reach customers and staff in five areas, each built by its own team. Press play and watch what lands where, and what comes back.", "Innerhalb eines Quartals erreichen sieben neue Interaktionsformen Kunden und Mitarbeitende in fünf Bereichen, jede von einem eigenen Team gebaut. Drücken Sie Abspielen und sehen Sie, was wo ankommt und was zurückkommt.")
    : o === "B"
      ? tt("Two applications with a clear need are piloted with real users, after an ethics and data review. At month 3 and month 6 a gate decides: scale, change or stop. Everything else waits.", "Zwei Anwendungen mit klarem Bedarf werden mit echten Nutzern pilotiert, nach einer Ethik- und Datenprüfung. In Monat 3 und Monat 6 entscheidet ein Gate: skalieren, ändern oder stoppen. Alles andere wartet.")
      : tt("The team reads, visits conferences and watches competitors. Twice a year it reviews the field. Customers and staff see nothing new this year.", "Das Team liest, besucht Konferenzen und beobachtet Wettbewerber. Zweimal im Jahr prüft es das Feld. Kunden und Mitarbeitende sehen dieses Jahr nichts Neues.");

/** Twelve months of an option: what reaches which area, month by month. */
export function Rollout({ option }: { option: "A" | "B" | "C" }) {
  const [m, setM] = useState(0);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setM((v) => Math.min(12, v + 1)), reduced() ? 80 : 700);
    return () => window.clearInterval(id);
  }, [play]);
  useEffect(() => {
    if (m >= 12) setPlay(false);
  }, [m]);
  const ev = EVENTS(option).filter((e) => e.m <= m);
  const areas = AREAS();
  const live = ev.filter((e) => e.kind === "launch" || e.kind === "pilot").length;
  const issues = ev.filter((e) => e.kind === "issue").length;
  return (
    <div className="space-y-2">
      <RealLife title={tt(`What option ${option} means in real life: twelve months`, `Was Option ${option} im echten Leben bedeutet: zwölf Monate`)} tone={option === "A" ? "orange" : option === "B" ? "teal" : "slate"}>{OPTION_TEXT(option)}</RealLife>
      <div className="flex flex-wrap items-center gap-2 text-[12px]">
        <button type="button" onClick={() => { if (m >= 12) setM(0); setPlay((v) => !v); }} className="min-h-[36px] rounded bg-[#1E3A5F] px-3 font-semibold text-white">{play ? tt("⏸ Pause", "⏸ Pause") : tt("▶ Play the year", "▶ Jahr abspielen")}</button>
        <input type="range" min={0} max={12} value={m} onChange={(e) => { setPlay(false); setM(Number(e.target.value)); }} aria-label={tt("Month", "Monat")} className="min-w-[140px] flex-1 accent-[#1E3A5F]" />
        <span className="w-20 text-right font-semibold">{tt(`Month ${m}`, `Monat ${m}`)}</span>
      </div>
      <div className="space-y-1.5 rounded-lg border border-line bg-white p-2" aria-live="polite">
        <div className="min-h-[24px] space-y-1">
          {ev.filter((e) => e.area === null).map((e) => <p key={e.label} className={clsx("rounded border px-2 py-0.5 text-[11.5px] font-semibold", KIND_CLS[e.kind])}>{tt(`Month ${e.m}`, `Monat ${e.m}`)} · {e.label}</p>)}
        </div>
        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
          {areas.map((a, i) => (
            <div key={a} className="min-h-[86px] rounded border border-line bg-[#F8FAFC] p-1">
              <p className="text-center text-[11px] font-bold text-[#334155]">{a}</p>
              <div className="mt-1 space-y-1">
                {ev.filter((e) => e.area === i).map((e) => <p key={e.label} className={clsx("rounded border px-1 py-0.5 text-[10.5px] leading-tight motion-safe:transition-opacity", KIND_CLS[e.kind])}>{e.label}</p>)}
              </div>
            </div>
          ))}
        </div>
        <p className="text-[11.5px] text-[#334155]">
          {option === "A"
            ? tt(`Live for customers and staff: ${live} new interactions · problems reported: ${issues} · ethics reviews done before launch: 0`, `Live für Kunden und Mitarbeitende: ${live} neue Interaktionen · gemeldete Probleme: ${issues} · Ethik-Prüfungen vor dem Start: 0`)
            : option === "B"
              ? tt(`In pilots with real users: ${live} · gates reached so far: ${ev.filter((e) => e.kind === "gate").length} of 2`, `In Pilots mit echten Nutzern: ${live} · bisher erreichte Gates: ${ev.filter((e) => e.kind === "gate").length} von 2`)
              : tt(`New for customers and staff: 0 · research activities so far: ${ev.filter((e) => e.kind === "research").length}`, `Neu für Kunden und Mitarbeitende: 0 · bisherige Rechercheaktivitäten: ${ev.filter((e) => e.kind === "research").length}`)}
        </p>
      </div>
      <SceneFrame><OptionPeople option={option} m={m} /></SceneFrame>
    </div>
  );
}

/** The people an option reaches, at month `m`: customers and staff meeting the new interactions (A), a pilot test with a real user (B), the research desk (C). */
export function OptionPeople({ option, m, small = false }: { option: "A" | "B" | "C"; m: number; small?: boolean }) {
  const aria =
    option === "A"
      ? tt("A customer with a phone is surrounded by new features that each work differently; a new employee in a VR headset feels sick", "Eine Kundin mit Handy ist von neuen Funktionen umgeben, die alle anders funktionieren; einem neuen Mitarbeiter mit VR-Brille ist übel")
      : option === "B"
        ? tt("A researcher tests the voice navigation with a user with low vision at home", "Eine Forscherin testet die Sprachnavigation mit einem sehbehinderten Nutzer zu Hause")
        : tt("A researcher reads papers at a desk; a customer uses the same app as last year", "Ein Forscher liest Studien am Schreibtisch; eine Kundin nutzt dieselbe App wie im letzten Jahr");
  const pane = (x: number, y: number, min: number, text: string, fill: string) => {
    const w = Math.max(min, [...text].length * 4.2 + 12);
    return (
    <g>
      <rect x={x} y={y} width={w} height={16} rx={4} fill={fill} stroke="#FFFFFF" />
      <text x={x + w / 2} y={y + 11} textAnchor="middle" fontSize={7} fontWeight={700} fill="#FFFFFF">{text}</text>
    </g>
    );
  };
  return (
    <svg viewBox="0 0 360 172" role={small ? undefined : "img"} aria-hidden={small || undefined} aria-label={small ? undefined : aria} className="h-auto w-full">
      <rect width={360} height={172} fill={option === "A" ? "#FFF7ED" : option === "B" ? "#F0FDFA" : "#F8FAFC"} />
      {option === "A" && (
        <g>
          <Person x={70} y={62} face={1} pose="stand" shirt="#BE185D" hair="#6B4226" hand={{ x: 98, y: 68 }} brows={m >= 4} />
          <rect x={94} y={56} width={10} height={18} rx={2} fill="#111827" />
          {m >= 1 && pane(112, 10, 70, tt("🎙 Speak now…", "🎙 Jetzt sprechen…"), "#2563EB")}
          {m >= 2 && pane(118, 32, 76, tt("🌈 Your mood: calm", "🌈 Ihre Stimmung: ruhig"), "#16A34A")}
          {m >= 3 && pane(112, 54, 66, tt("🧊 3D account", "🧊 3D-Konto"), "#0891B2")}
          {m >= 2 && pane(4, 4, 60, tt("👋 Wave to open", "👋 Winken zum Öffnen"), "#EA580C")}
          {m >= 4 && <Bubble x={104} y={84} w={150} text={tt("“Every new thing works differently…”", "„Jedes neue Ding funktioniert anders…“")} tail="none" />}
          {m >= 1 && (
            <g>
              <Person x={270} y={62} face={-1} pose="stand" gear={["vr"]} shirt="#7C3AED" dizzy={m >= 6} hand={{ x: 246, y: 76 }} />
              <text x={270} y={168} textAnchor="middle" fontSize={7.5} fill="#334155" stroke="#FFFFFF" strokeWidth={3} paintOrder="stroke">{tt("HR: VR onboarding for new staff", "HR: VR-Onboarding für neue Mitarbeitende")}</text>
            </g>
          )}
          {m === 0 && !small && <text x={240} y={70} textAnchor="middle" fontSize={8} fill="#475569">{tt("Month 0: nothing launched yet", "Monat 0: noch nichts gestartet")}</text>}
        </g>
      )}
      {option === "B" && (
        <g>
          <g fill="#64748B"><rect x={66} y={80} width={5} height={46} rx={2} /><rect x={66} y={120} width={54} height={5} rx={2} /><rect x={72} y={125} width={5} height={38} /></g>
          <Person x={90} y={66} face={1} gear={["glasses"]} shirt="#0F766E" hair="#9CA3AF" hand={{ x: 128, y: 80 }} mouth={m >= 1 ? "open" : "none"} />
          <rect x={124} y={70} width={10} height={18} rx={2} fill="#111827" />
          <Person x={210} y={66} face={-1} pose="stand" shirt="#334155" hair="#1F2937" hand={{ x: 188, y: 84 }} />
          <rect x={178} y={76} width={14} height={18} rx={1.5} fill="#FFFFFF" stroke="#94A3B8" />
          {m >= 1 ? <Bubble x={60} y={6} w={128} text={tt("“Open my orders, please.”", "„Bitte meine Bestellungen öffnen.“")} /> : !small && <text x={150} y={20} textAnchor="middle" fontSize={8} fill="#475569">{tt("Month 0: ethics and data review first", "Monat 0: zuerst Ethik- und Datenprüfung")}</text>}
          {m >= 1 && <text x={196} y={168} textAnchor="middle" fontSize={7.5} fill="#334155" stroke="#FFFFFF" strokeWidth={3} paintOrder="stroke">{tt("pilot test: voice navigation with a user with low vision", "Pilottest: Sprachnavigation mit einem sehbehinderten Nutzer")}</text>}
          <g transform="translate(300 40)">
            <polygon points="0,-20 20,0 0,20 -20,0" fill={m >= 3 ? "#0F766E" : "#E2E8F0"} />
            <text x={0} y={3} textAnchor="middle" fontSize={7} fontWeight={700} fill={m >= 3 ? "#FFFFFF" : "#64748B"}>{tt("GATE", "GATE")}</text>
            <text x={0} y={34} textAnchor="middle" fontSize={7} fill="#334155">{m >= 6 ? tt("month 6", "Monat 6") : m >= 3 ? tt("month 3", "Monat 3") : tt("ahead", "kommt")}</text>
          </g>
        </g>
      )}
      {option === "C" && (
        <g>
          <rect x={20} y={98} width={130} height={6} fill="#A16207" />
          <g fill="#64748B"><rect x={36} y={80} width={5} height={46} rx={2} /><rect x={36} y={120} width={54} height={5} rx={2} /><rect x={42} y={125} width={5} height={38} /></g>
          <Person x={60} y={66} face={1} gear={["glasses"]} shirt="#334155" hair="#9CA3AF" eyes="down" hand={{ x: 104, y: 96 }} />
          {[0, 1, 2].map((i) => <rect key={i} x={96 + i * 6} y={88 - i * 4} width={26} height={10} fill="#FFFFFF" stroke="#94A3B8" transform={`rotate(${-6 + i * 5} ${108} 94)`} />)}
          <text x={84} y={20} fontSize={7.5} fill="#334155">{m >= 4 ? tt("📚 papers read · 🎤 conference", "📚 Studien gelesen · 🎤 Konferenz") : tt("📚 reading papers", "📚 Studien lesen")}</text>
          <Person x={280} y={62} face={-1} pose="stand" shirt="#BE185D" hair="#6B4226" hand={{ x: 256, y: 72 }} />
          <rect x={244} y={62} width={10} height={18} rx={2} fill="#111827" />
          <Bubble x={190} y={6} w={120} text={tt("“Same app as last year.”", "„Dieselbe App wie letztes Jahr.“")} tail="right" />
          <text x={270} y={168} textAnchor="middle" fontSize={7.5} fill="#334155" stroke="#FFFFFF" strokeWidth={3} paintOrder="stroke">{tt("customers and staff: nothing new", "Kunden und Mitarbeitende: nichts Neues")}</text>
        </g>
      )}
    </svg>
  );
}

/** A still thumbnail of an option at the end of the year. */
export function RolloutThumb({ option }: { option: "A" | "B" | "C" }) {
  const ev = EVENTS(option);
  return (
    <div className="grid grid-cols-6 gap-0.5 p-1">
      {AREAS().map((a, i) => (
        <div key={a} className="flex min-h-[38px] flex-col items-center gap-0.5 rounded bg-[#F1F5F9] p-0.5">
          {ev.filter((e) => e.area === i && e.kind !== "research").map((e) => <span key={e.label} className={clsx("block h-2 w-full rounded-sm border", KIND_CLS[e.kind])} />)}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ Block 2.1 · NextWorld: the prototypes in use */

/** AR-supported advice: a customer at home points the phone at a corner; a virtual armchair appears; the camera image goes to a cloud service. */
export function ArAdviceScene({ t, small = false }: { t: number; small?: boolean }) {
  const up = t % 3 !== 2;
  return (
    <svg viewBox="0 0 360 170" role={small ? undefined : "img"} aria-hidden={small || undefined} aria-label={small ? undefined : tt("A customer at home points a phone at an empty corner; a virtual armchair appears on the screen and in the corner; an arrow shows the camera image going to a cloud service", "Eine Kundin zu Hause richtet das Handy auf eine leere Ecke; ein virtueller Sessel erscheint auf dem Bildschirm und in der Ecke; ein Pfeil zeigt, wie das Kamerabild an einen Cloud-Dienst geht")} className="h-auto w-full">
      <rect width={360} height={170} fill="#FFF7ED" />
      <rect x={0} y={140} width={360} height={30} fill="#FED7AA" />
      <line x1={220} y1={0} x2={220} y2={140} stroke="#FDBA74" />
      <g opacity={up ? 0.85 : 0.35}>
        <rect x={250} y={96} width={60} height={34} rx={6} fill="none" stroke="#0E7490" strokeDasharray="4 3" strokeWidth={1.5} />
        <rect x={244} y={80} width={12} height={50} rx={4} fill="none" stroke="#0E7490" strokeDasharray="4 3" strokeWidth={1.5} />
        <text x={280} y={150} textAnchor="middle" fontSize={7.5} fill="#0E7490">{tt("virtual armchair", "virtueller Sessel")}</text>
      </g>
      <Person x={110} y={70} face={1} pose="stand" shirt="#BE185D" hair="#6B4226" hand={{ x: 150, y: 76 }} hand2={{ x: 146, y: 86 }} />
      <rect x={146} y={62} width={14} height={24} rx={2} fill="#111827" />
      <rect x={147.5} y={64} width={11} height={20} fill="#E0F2FE" />
      <rect x={149} y={74} width={8} height={6} rx={1.5} fill="#0E7490" opacity={up ? 1 : 0.3} />
      <line x1={160} y1={74} x2={244} y2={110} stroke="#0E7490" strokeOpacity={0.4} strokeDasharray="2 3" />
      <path d="M300 22 a10 10 0 0 1 18 -4 a8 8 0 0 1 14 6 a7 7 0 0 1 -2 14 h-30 a8 8 0 0 1 0 -16 z" fill="#E2E8F0" stroke="#94A3B8" />
      <text x={314} y={33} textAnchor="middle" fontSize={6.5} fill="#334155">{tt("cloud", "Cloud")}</text>
      <path d="M160 62 Q230 10 296 30" stroke="#DC2626" strokeWidth={1.3} fill="none" strokeDasharray="4 3" markerEnd="url(#arr16)" />
      <defs><marker id="arr16" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#DC2626" /></marker></defs>
      {!small && <text x={196} y={30} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#B91C1C">{tt("camera image of the living room", "Kamerabild des Wohnzimmers")}</text>}
      {!small && <text x={180} y={164} fontSize={7.5} fill="#334155">{tt("at home · second visit: not tracked", "zu Hause · zweiter Besuch: nicht erfasst")}</text>}
    </svg>
  );
}

type Use = "ar" | "vr" | "neuro";
const USE_TEXT = (): Record<Use, [string, string, string]> => ({
  ar: [tt("AR-supported advice", "AR-gestützte Beratung"), tt("What happens in real life: a customer at home", "Was im echten Leben passiert: eine Kundin zu Hause"), tt("The customer points the phone at a corner of her living room, and the app places the product there to scale. To do that, the camera image of the room is sent to a cloud service. Whether she comes back later, nobody tracked.", "Die Kundin richtet das Handy auf eine Ecke ihres Wohnzimmers, und die App stellt das Produkt maßstabsgetreu dorthin. Dafür wird das Kamerabild des Zimmers an einen Cloud-Dienst geschickt. Ob sie später wiederkommt, hat niemand erfasst.")],
  vr: [tt("VR-based training", "VR-gestütztes Training"), tt("What happens in real life: a training session", "Was im echten Leben passiert: eine Trainingseinheit"), tt("A technician trains on a virtual machine with a headset and two controllers. 42 sessions were completed and 6 people felt unwell. Whether they then made fewer errors on the real machines was not measured.", "Ein Techniker trainiert mit Brille und zwei Controllern an einer virtuellen Maschine. 42 Einheiten wurden abgeschlossen, 6 Personen fühlten sich unwohl. Ob sie danach an den echten Maschinen weniger Fehler machten, wurde nicht gemessen.")],
  neuro: [tt("Neuro-informed UX research", "Neuro-informierte UX-Forschung"), tt("What happens in real life: the heatmap study", "Was im echten Leben passiert: die Heatmap-Studie"), tt("Ten colleagues look at the page with an eye-tracker. The heatmap shows where the eyes rested, and the banner moves, so it pulls the eye. There was no written hypothesis and no consent form.", "Zehn Kollegen schauen mit einem Eye-Tracker auf die Seite. Die Heatmap zeigt, wo die Augen verweilten, und das Banner bewegt sich, also zieht es den Blick an. Es gab keine schriftliche Hypothese und keine Einwilligung.")],
});

/** The three NextWorld prototypes in use, one at a time. */
export function PrototypesInUse() {
  const [use, setUse] = useState<Use>("ar");
  const t = useClock(900);
  const txt = USE_TEXT();
  return (
    <div className="space-y-2 rounded-lg border border-line bg-paper p-2.5">
      <p className="text-[12.5px] font-semibold">{tt("See each prototype in use", "Jeden Prototyp im Einsatz sehen")}</p>
      <div className="flex flex-wrap gap-1.5">{(Object.keys(txt) as Use[]).map((k) => <Chip key={k} on={use === k} onClick={() => setUse(k)}>{txt[k][0]}</Chip>)}</div>
      <RealLife title={txt[use][1]} tone="cyan">{txt[use][2]}</RealLife>
      <SceneFrame>
        {use === "ar" && <ArAdviceScene t={t} />}
        {use === "vr" && <RealityRoom proto="train" real={false} t={t} />}
        {use === "neuro" && <LabHeatScene t={t} who={tt("Colleague 3 of 10", "Kollege 3 von 10")} brand="#155E75" />}
      </SceneFrame>
    </div>
  );
}
