"use client";

import { useState } from "react";

const SHOTS = [
  { file: "flow", tab: "Lead-to-deal flow", text: "Follow every lead from source and channel to the final result." },
  { file: "funnel", tab: "Lead funnel", text: "See how each lead source moves from first contact to a won deal." },
  { file: "won", tab: "Won deals", text: "Track won deals, win rate and days to close, month by month." },
  { file: "predicted", tab: "Predicted vs actual", text: "Compare predicted conversion with what really happened, by lead source." },
  { file: "probability", tab: "Probability", text: "Open deals grouped by how likely they are to close." },
  { file: "deferred", tab: "Deferred pipeline", text: "Know who said yes now and who to re-engage later." },
];

// Sample figures, matching the screenshots above.
const SOURCES = [
  { name: "Google Maps", leads: 4800, won: 1096 },
  { name: "Web search", leads: 3600, won: 658 },
  { name: "LinkedIn", leads: 2400, won: 490 },
  { name: "Not scraped", leads: 1200, won: 192 },
];
const VALUE_PER_WIN = 500;

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
const num = (n: number) => Math.round(n).toLocaleString("en-US");

export default function SalesAnalytics() {
  const [active, setActive] = useState(0);
  const [increase, setIncrease] = useState(SOURCES.map(() => 0));

  const shot = SHOTS[active];
  const baseLeads = sum(SOURCES.map((s) => s.leads));
  const baseWon = sum(SOURCES.map((s) => s.won));
  const leads = sum(SOURCES.map((s, i) => s.leads * (1 + increase[i] / 100)));
  const won = sum(SOURCES.map((s, i) => s.won * (1 + increase[i] / 100)));

  const results = [
    { label: "Leads", now: baseLeads, next: leads, prefix: "" },
    { label: "Won deals", now: baseWon, next: won, prefix: "" },
    { label: "Won value", now: baseWon * VALUE_PER_WIN, next: won * VALUE_PER_WIN, prefix: "$" },
  ];

  return (
    <section id="analytics" className="py-20 md:py-28 px-4 sm:px-6 bg-white dark:bg-slate-950/60 border-y border-slate-100 dark:border-slate-800/70">
      <div className="max-w-6xl mx-auto">
        <div className="reveal text-center max-w-2xl mx-auto">
          <p className="eyebrow justify-center"><i className="fas fa-chart-column"></i> Sales analytics</p>
          <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">Advanced analytics and prediction.</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg leading-relaxed">From one sales rep to the whole company: filter by rep, lead source or channel, and compare predicted results with actual ones.</p>
        </div>

        <div className="reveal mt-10" data-delay="1">
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Choose a report">
            {SHOTS.map((s, i) => (
              <button
                key={s.file}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`chip transition ${i === active ? "bg-blue-600 text-white !border-blue-600" : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`}
              >
                {s.tab}
              </button>
            ))}
          </div>
          <figure className="mt-6">
            <a href={`/analytics/${shot.file}.png`} target="_blank" rel="noopener noreferrer" className="mockup block !bg-white">
              <img src={`/analytics/${shot.file}.png`} alt={`${shot.tab} report in EternityCRM`} width={1190} height={580} loading="lazy" className="w-full h-auto" />
            </a>
            <figcaption className="text-sm text-center text-slate-500 dark:text-slate-400 mt-4">{shot.text} <span className="text-slate-400">Sample data.</span></figcaption>
          </figure>
        </div>

        <div className="reveal card p-6 md:p-8 mt-14" data-delay="1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Try the what-if simulator</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Add more leads to a source and see what could follow at the same win rate.</p>
            </div>
            <button type="button" onClick={() => setIncrease(SOURCES.map(() => 0))} className="btn-secondary !py-2 !px-4">Reset</button>
          </div>

          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 mt-6">
            <div className="space-y-5">
              {SOURCES.map((source, i) => (
                <label key={source.name} className="block">
                  <span className="flex justify-between gap-3 text-sm">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{source.name}</span>
                    <span className="text-slate-500 dark:text-slate-400">+{increase[i]}% · {num(source.leads * (1 + increase[i] / 100))} leads</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={increase[i]}
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      setIncrease((prev) => prev.map((v, j) => (j === i ? value : v)));
                    }}
                    className="w-full mt-2 accent-blue-600"
                  />
                </label>
              ))}
            </div>
            <dl className="grid sm:grid-cols-3 lg:grid-cols-1 gap-3">
              {results.map((r) => (
                <div key={r.label} className="rounded-xl bg-slate-50 dark:bg-slate-900 p-4">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">{r.label}</dt>
                  <dd className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{r.prefix}{num(r.next)}</dd>
                  <dd className="text-xs text-slate-500 dark:text-slate-400 mt-1">Now {r.prefix}{num(r.now)} · +{((r.next / r.now - 1) * 100).toFixed(1)}%</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="text-xs text-slate-400 mt-6">An illustration using sample data, not a forecast for your business.</p>
        </div>
      </div>
    </section>
  );
}
