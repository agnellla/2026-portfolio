"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "./motion";

/* ── Browser frame with a real screenshot that tilts toward the pointer ── */
export function BrowserShot({ src, url, href, alt }) {
  const reduced = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const onMove = (e) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: py * -5, y: px * 7 });
  };
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className="block rounded-2xl border border-slate-200 overflow-hidden shadow-sm bg-white transition-[transform,box-shadow] duration-300 ease-out hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      aria-label={`Open ${url} in a new tab`}
    >
      <div className="bg-slate-100 px-4 py-2.5 flex items-center gap-2 border-b border-slate-200">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-300"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-amber-300"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-300"></div>
        </div>
        <div className="flex-1 bg-white rounded-md px-3 py-1 text-[10px] text-slate-400 font-mono border border-slate-200 truncate">
          {url}
        </div>
        <span className="text-[10px] font-bold text-slate-500">Open ↗</span>
      </div>
      <div className="relative w-full" style={{ aspectRatio: "1374/860" }}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-cover object-top" />
      </div>
    </a>
  );
}

/* ── Phone frame that steps through real app screens ── */
export function PhoneGallery({ screens }) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduced || paused) return;
    const t = setInterval(() => setI((p) => (p + 1) % screens.length), 3800);
    return () => clearInterval(t);
  }, [reduced, paused, screens.length]);
  return (
    <div
      className="flex flex-col items-center gap-4"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="relative w-[230px] rounded-[2.4rem] bg-slate-900 p-2.5 shadow-2xl shadow-orange-200/60">
        <div className="relative w-full overflow-hidden rounded-[1.9rem] bg-[#fdf3df]" style={{ aspectRatio: "860/1800" }}>
          {screens.map((s, idx) => (
            <div
              key={s.src}
              className={`absolute inset-0 transition-all duration-700 ease-out ${idx === i ? "opacity-100 scale-100" : "opacity-0 scale-[1.03]"}`}
              aria-hidden={idx !== i}
            >
              <Image src={s.src} alt={s.alt} fill sizes="230px" className="object-cover object-top" />
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5" role="tablist" aria-label="Patch screens">
        {screens.map((s, idx) => (
          <button
            key={s.src}
            role="tab"
            aria-selected={idx === i}
            onClick={() => setI(idx)}
            className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${idx === i ? "bg-orange-500 text-white" : "bg-orange-50 text-orange-700 hover:bg-orange-100"}`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── ApexStrategy: linear model vs LightGBM, switchable metric ── */
const DUEL = [
  { key: "mae", label: "Average error", unit: "s", linear: 0.61, gbm: 0.672, dp: 3, note: "Mean absolute error on lap time, leave-one-race-out." },
  { key: "worst", label: "Worst race", unit: "s", linear: 1.12, gbm: 2.11, dp: 2, note: "Error on the single worst held-out race." },
  { key: "sd", label: "Stability", unit: "s", linear: 0.16, gbm: 0.35, dp: 2, note: "Spread of the error across races. Lower is steadier." },
];

export function ModelDuel() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [k, setK] = useState(0);
  const m = DUEL[k];
  const max = Math.max(m.linear, m.gbm) * 1.08;
  const bar = (v) => (inView ? `${(v / max) * 100}%` : "0%");
  const fmt = (v) => v.toFixed(m.dp);
  return (
    <div ref={ref} className="bg-slate-900 text-white rounded-2xl p-5 shadow-lg">
      <div className="flex items-center justify-between gap-3 mb-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Model duel, 23 circuits, 25,429 laps</p>
      </div>
      <div className="flex gap-1 mb-5 bg-white/5 p-1 rounded-xl" role="tablist" aria-label="Metric">
        {DUEL.map((d, idx) => (
          <button
            key={d.key}
            role="tab"
            aria-selected={idx === k}
            onClick={() => setK(idx)}
            className={`flex-1 px-2 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${idx === k ? "bg-white text-slate-900" : "text-slate-300 hover:text-white"}`}
          >
            {d.label}
          </button>
        ))}
      </div>
      {[
        ["Linear model", m.linear, "bg-red-500", "Shipped"],
        ["LightGBM", m.gbm, "bg-slate-500", "Memorised races"],
      ].map(([name, v, c, tag]) => (
        <div key={name} className="mb-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="font-bold">
              {name} <span className="text-slate-400 font-normal">· {tag}</span>
            </span>
            <span className="font-mono">{fmt(v)}{m.unit}</span>
          </div>
          <div className="h-3 rounded-full bg-white/10 overflow-hidden">
            <div className={`h-full rounded-full ${c} transition-[width] duration-700 ease-out`} style={{ width: bar(v) }} />
          </div>
        </div>
      ))}
      <p className="text-[11px] text-slate-400 mt-3">{m.note} Lower is better.</p>
    </div>
  );
}

/* ── ApexStrategy: the replay gate, one dot per real race ── */
export function ReplayGate() {
  const [ref, inView] = useInView({ threshold: 0.5 });
  const rows = [
    ["2024", 17, "Season it was trained on"],
    ["2025", 13, "Season it never saw"],
  ];
  return (
    <div ref={ref} className="bg-white border border-slate-200 rounded-2xl p-5">
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Replay gate: rebuild 20 real races</p>
      {rows.map(([yr, pass, sub], r) => (
        <div key={yr} className="mb-3 last:mb-0">
          <div className="flex justify-between items-baseline mb-1.5">
            <span className="text-sm font-bold text-slate-800">
              {yr} <span className="text-xs font-normal text-slate-400">{sub}</span>
            </span>
            <span className="text-sm font-bold text-red-600">{pass}/20</span>
          </div>
          <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1" aria-label={`${pass} of 20 replays passed in ${yr}`}>
            {Array.from({ length: 20 }).map((_, d) => (
              <span
                key={d}
                className={`aspect-square rounded-full transition-all duration-500 ${inView && d < pass ? "bg-red-500 scale-100" : "bg-slate-200 scale-75"}`}
                style={{ transitionDelay: `${r * 260 + d * 35}ms` }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── MakanReview: the five agents, click through, my part marked ── */
const STAGES = [
  { name: "Extract", mine: true, text: "Reads each review in English, Mandarin, Malay or Tamil and turns it into a structured record: topic, sentiment, dish, staff role and time slot, from a fixed topic vocabulary." },
  { name: "Spot trends", text: "Flags a topic only after three straight weeks of rising complaints, so one bad day doesn't trigger an alarm." },
  { name: "Suggest a fix", text: "Proposes one specific change, such as adding a runner to the 12:00 to 13:30 lunch service." },
  { name: "Draft replies", text: "Writes a reply to each reviewer in the language they wrote in." },
  { name: "Brief the owner", text: "Sends a weekly Telegram brief with Approve and Reject buttons. Nothing goes out without the owner." },
];

export function ReviewPipeline() {
  const [i, setI] = useState(0);
  const s = STAGES[i];
  return (
    <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-5">
      <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-700/70 mb-3">Five agents, one weekly brief. Tap a step.</p>
      <ol className="flex flex-wrap items-center gap-1.5 mb-4">
        {STAGES.map((st, idx) => (
          <li key={st.name} className="flex items-center gap-1.5">
            <button
              onClick={() => setI(idx)}
              aria-pressed={idx === i}
              className={`relative px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                idx === i ? "bg-emerald-600 text-white shadow-md -translate-y-0.5" : "bg-white text-emerald-800 border border-emerald-200 hover:border-emerald-400"
              }`}
            >
              {st.name}
              {st.mine && (
                <span className="absolute -top-2 -right-2 bg-amber-300 text-amber-900 text-[9px] px-1.5 py-0.5 rounded-full">mine</span>
              )}
            </button>
            {idx < STAGES.length - 1 && <span className="text-emerald-300" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
      <p key={i} className="text-sm text-slate-600 leading-relaxed animate-[fadeIn_0.35s_ease-out] min-h-[64px]">
        {s.text}
      </p>
    </div>
  );
}

/* ── AIESEC: the watermelon only shows when you ask the members ── */
export function Watermelon() {
  const [asked, setAsked] = useState(false);
  const cell = "rounded-lg p-3 min-h-[74px] flex flex-col justify-center transition-all duration-500";
  return (
    <div>
      <div className="flex gap-1 mb-3 bg-white border border-slate-200 p-1 rounded-xl w-fit" role="tablist" aria-label="Data source">
        {[
          [false, "The dashboard"],
          [true, "Ask the members"],
        ].map(([v, label]) => (
          <button
            key={label}
            role="tab"
            aria-selected={asked === v}
            onClick={() => setAsked(v)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${asked === v ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="text-[9px] font-bold uppercase tracking-widest text-amber-600 mb-1.5">Sustainable, per the members</p>
      <div className="grid grid-cols-2 gap-1.5">
        <div className={`${cell} bg-white border border-slate-200`}>
          <p className="text-[11px] font-bold text-slate-700">Coasting</p>
          <p className="text-[9px] text-slate-400 mt-0.5 leading-snug">Team fine, targets missed</p>
        </div>
        <div className={`${cell} bg-green-50 border border-green-200`}>
          <p className="text-[11px] font-bold text-green-700">Genuinely healthy</p>
          <p className="text-[9px] text-green-600/70 mt-0.5 leading-snug">Targets met, and it holds</p>
        </div>
        <div className={`${cell} bg-white border border-slate-200`}>
          <p className="text-[11px] font-bold text-slate-700">Visibly struggling</p>
          <p className="text-[9px] text-slate-400 mt-0.5 leading-snug">Already showing in the numbers</p>
        </div>
        <div
          className={`${cell} ${asked ? "bg-red-50 border-2 border-red-300 shadow-[inset_0_0_0_4px_#bbf7d0]" : "bg-green-50 border border-green-200"}`}
          aria-live="polite"
        >
          <p className={`text-[11px] font-bold ${asked ? "text-red-700" : "text-green-700"}`}>{asked ? "Watermelon" : "Looks healthy"}</p>
          <p className={`text-[9px] mt-0.5 leading-snug ${asked ? "text-red-500" : "text-green-600/70"}`}>
            {asked ? "Green outside, red inside: targets met, paid for by the team" : "Targets met. Nothing to see here?"}
          </p>
        </div>
      </div>
      <div className="flex justify-between mt-1.5">
        <p className="text-[9px] text-slate-400 font-bold">low</p>
        <p className="text-[9px] font-bold uppercase tracking-widest text-purple-600">Performance, per the KPIs</p>
        <p className="text-[9px] text-slate-400 font-bold">high</p>
      </div>
    </div>
  );
}
