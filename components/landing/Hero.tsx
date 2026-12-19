"use client";

import { useEffect, useState } from "react";

const INSIGHTS = [
  "Pipeline health is strong. Two deals in Negotiation haven't been contacted in 4 days — schedule follow-ups?",
  "Churn risk decreased by 12% this week — champions are re-engaging on WhatsApp and email.",
  "Forecast: closing 6 of 14 open deals lifts pipeline conversion to 43% this month.",
  "Leads from Google Maps engage 2x faster after a WhatsApp intro — 24 new leads are ready.",
  "Call quality steady at MOS 4.5 · SMS delivery at 99% this week. No action needed.",
  "Campaign batch 3 finished: 118 delivered, 2 auto-retried, 41 replies logged to timelines.",
];

interface LogEntry {
  id: number;
  icon: string;
  text: string;
  time: string;
}

// Sample data only: the preview is a simulation, not a real account.
const ACTIVITY: LogEntry[] = [
  { id: 1, icon: "fab fa-whatsapp text-emerald-500", text: "WhatsApp inbound · “Can you send the revised proposal?”", time: "09:41" },
  { id: 2, icon: "fas fa-envelope text-blue-500", text: "Email opened · Proposal_v3.pdf", time: "09:38" },
  { id: 3, icon: "fas fa-phone-volume text-amber-500", text: "Call completed · 6 min · MOS 4.5", time: "09:31" },
];

type Stats = { leads: number; pipeline: number; conversations: number; unread: number; stages: number[] };

const START: Stats = { leads: 128, pipeline: 84200, conversations: 1432, unread: 3, stages: [62, 45, 30, 18] };

/** Events replayed in the feed, each with the figures it moves. */
const EVENTS: (Omit<LogEntry, "id" | "time"> & { change: Partial<Omit<Stats, "stages">>; stage?: number })[] = [
  { icon: "fas fa-qrcode text-rose-500", text: "New lead captured · Tech Summit", change: { leads: 1 }, stage: 0 },
  { icon: "fas fa-comment-dots text-cyan-500", text: "SMS replied · Mugisha Logistics", change: { conversations: 1 } },
  { icon: "fas fa-file-lines text-violet-500", text: "Proposal sent · Nakato Events", change: { pipeline: 1200 }, stage: 1 },
  { icon: "fab fa-whatsapp text-emerald-500", text: "WhatsApp inbound · “Is Friday still on?”", change: { conversations: 1 } },
  { icon: "fas fa-handshake text-amber-500", text: "Deal moved to Negotiation", change: {}, stage: 2 },
  { icon: "fas fa-money-check-dollar text-emerald-500", text: "Payment received · $1,250", change: { pipeline: -1250 }, stage: 3 },
  { icon: "fas fa-envelope text-blue-500", text: "Email opened · Quote_1042.pdf", change: { conversations: 1 } },
];

export default function Hero() {
  const [stats, setStats] = useState(START);
  const [log, setLog] = useState(ACTIVITY);
  const [insight, setInsight] = useState(INSIGHTS[0]);
  const [streamLabel, setStreamLabel] = useState("updated");

  // ---------- Live preview simulation ----------
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let count = 0;
    const feed = setInterval(() => {
      if (document.hidden) return;
      const event = EVENTS[count % EVENTS.length];
      const id = ACTIVITY.length + ++count;
      const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setLog((prev) => [{ id, time, icon: event.icon, text: event.text }, ...prev].slice(0, 3));
      setStats((prev) => ({
        leads: prev.leads + (event.change.leads ?? 0),
        pipeline: prev.pipeline + (event.change.pipeline ?? 0),
        conversations: prev.conversations + (event.change.conversations ?? 0),
        unread: Math.min(prev.unread + 1, 9),
        // The stage this event touches grows; it resets before the bar gets too long.
        stages: prev.stages.map((w, i) => (i !== event.stage ? w : w >= 80 ? START.stages[i] : w + 4)),
      }));
    }, 3000);

    let message = 0;
    let length = INSIGHTS[0].length;
    let pause = 180; // ticks to hold a finished insight (~4.5s)
    const typing = setInterval(() => {
      if (document.hidden) return;
      if (length >= INSIGHTS[message].length) {
        if (pause-- > 0) return;
        message = (message + 1) % INSIGHTS.length;
        length = 0;
        pause = 180;
        setStreamLabel("streaming");
      }
      length += 1;
      setInsight(INSIGHTS[message].slice(0, length));
      if (length >= INSIGHTS[message].length) setStreamLabel("updated");
    }, 25);

    return () => {
      clearInterval(feed);
      clearInterval(typing);
    };
  }, []);

  return (
    <header id="top" className="relative pt-28 md:pt-32 pb-16 md:pb-24 px-4 sm:px-6 overflow-hidden">

      <div className="max-w-7xl mx-auto relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10 lg:items-center">
        <div className="max-w-3xl mx-auto lg:mx-0 text-center lg:text-left">
          <div className="reveal">
            <a href="#ai-customers" className="chip bg-blue-50 text-blue-700 border-blue-200/70 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/70 hover:-translate-y-0.5 transition">
              <i className="fas fa-rocket"></i> Coming soon: AI that finds you paying customers <i className="fas fa-arrow-right text-[10px]"></i>
            </a>
          </div>
          <h1 className="reveal text-4xl sm:text-5xl lg:text-[38px] xl:text-[48px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08] mt-5" data-delay="1">
            One CRM for every{" "}<br className="hidden sm:block" />
            <span className="text-gradient">customer conversation.</span>
          </h1>
          <p className="reveal text-lg md:text-xl text-slate-500 dark:text-slate-400 leading-relaxed mt-6 max-w-2xl mx-auto lg:mx-0" data-delay="2">
            EternityCRM brings leads, sales pipelines, campaigns, and every WhatsApp, email, SMS, and call into one intelligent workspace — with AI agents working alongside your team.
          </p>
          <div className="reveal flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mt-9" data-delay="3">
            <a href="#demo" className="btn-primary w-full sm:w-auto"><i className="fas fa-calendar-check"></i> Book a demo</a>
          </div>
          <p className="reveal text-xs text-slate-400 dark:text-slate-500 mt-5" data-delay="3">Free demo · Tailored to your team</p>
        </div>

        {/* ===== Product mockup (pure CSS, no stock imagery) ===== */}
        <div className="reveal relative min-w-0" data-delay="2">
          <div className="relative max-w-5xl mx-auto">
            <div className="mockup relative z-10">
              {/* window chrome */}
              <div className="mockup-bar">
                <span className="mockup-dot bg-rose-400"></span>
                <span className="mockup-dot bg-amber-400"></span>
                <span className="mockup-dot bg-emerald-400"></span>
                <img src="/logo.png" alt="" className="w-6 h-6 rounded-lg object-contain shadow-sm ml-2 shrink-0" />
                <div className="flex-1 min-w-0 max-w-xs">
                  <div className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-[11px] text-slate-400 flex items-center gap-2">
                    <i className="fas fa-lock text-[9px]"></i> <span className="truncate">app.eternitycrm.com/dashboard</span>
                  </div>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <span className="relative w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <i className="fas fa-bell text-[11px] text-slate-500 dark:text-slate-400"></i>
                    <span className="absolute -top-1.5 -right-1.5 min-w-[15px] h-[15px] px-1 rounded-full bg-rose-500 text-white text-[8px] font-bold flex items-center justify-center">{stats.unread}</span>
                  </span>
                  <span className="chip bg-emerald-50 text-emerald-600 border-emerald-200/70 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70"><i className="fas fa-circle text-[7px] animate-pulse"></i> Live demo</span>
                </div>
              </div>
              <div className="grid grid-cols-[52px_minmax(0,1fr)] sm:grid-cols-[180px_minmax(0,1fr)] lg:grid-cols-[52px_minmax(0,1fr)]">
                {/* mini sidebar */}
                <div className="border-r border-slate-100 dark:border-slate-800 p-2.5 sm:p-3 space-y-1 bg-slate-50/60 dark:bg-slate-950/40">
                  <div className="hidden sm:flex lg:hidden items-center gap-2 px-2.5 pb-3 mb-2 border-b border-slate-100 dark:border-slate-800">
                    <img src="/logo.png" alt="" className="w-6 h-6 rounded-lg object-contain shadow-sm" />
                    <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200 tracking-tight">Eternity<span className="text-blue-600 dark:text-blue-400">CRM</span></span>
                  </div>
                  <div className="hidden sm:flex lg:hidden items-center gap-2 px-2.5 py-2 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-300 text-xs font-semibold">
                    <i className="fas fa-tachometer-alt"></i> Dashboard
                  </div>
                  <div className="hidden sm:flex lg:hidden items-center gap-2 px-2.5 py-2 rounded-lg text-slate-500 dark:text-slate-400 text-xs">
                    <i className="fas fa-users text-emerald-500"></i> Customers
                  </div>
                  <div className="hidden sm:flex lg:hidden items-center gap-2 px-2.5 py-2 rounded-lg text-slate-500 dark:text-slate-400 text-xs">
                    <i className="fas fa-bullhorn text-amber-500"></i> Campaigns
                  </div>
                  <div className="hidden sm:flex lg:hidden items-center gap-2 px-2.5 py-2 rounded-lg text-slate-500 dark:text-slate-400 text-xs">
                    <i className="fas fa-chart-line text-indigo-400"></i> AI Analytics
                  </div>
                  <div className="hidden sm:flex lg:hidden items-center gap-2 px-2.5 py-2 rounded-lg text-slate-500 dark:text-slate-400 text-xs">
                    <i className="fas fa-comments text-cyan-500"></i> Team Chat
                  </div>
                  <div className="flex sm:hidden lg:flex flex-col items-center gap-3 py-2 text-slate-400 text-xs">
                    <i className="fas fa-tachometer-alt text-blue-500"></i><i className="fas fa-users"></i><i className="fas fa-bullhorn"></i><i className="fas fa-chart-line"></i><i className="fas fa-comments"></i>
                  </div>
                </div>
                {/* main panel */}
                <div className="p-3.5 sm:p-5">
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    <div className="card !rounded-xl p-3 sm:p-4">
                      <p className="text-[10px] sm:text-[11px] text-slate-400 font-medium">Open leads</p>
                      <p className="text-base sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">{stats.leads}</p>
                      <p className="text-[9px] text-emerald-500 font-semibold mt-1"><i className="fas fa-arrow-trend-up"></i> this week</p>
                    </div>
                    <div className="card !rounded-xl p-3 sm:p-4">
                      <p className="text-[10px] sm:text-[11px] text-slate-400 font-medium">Pipeline value</p>
                      <p className="text-base sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">${(stats.pipeline / 1000).toFixed(1)}k</p>
                      <p className="text-[9px] text-blue-500 font-semibold mt-1"><i className="fas fa-robot"></i> AI forecast</p>
                    </div>
                    <div className="card !rounded-xl p-3 sm:p-4">
                      <p className="text-[10px] sm:text-[11px] text-slate-400 font-medium">Conversations</p>
                      <p className="text-base sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">{stats.conversations.toLocaleString("en-US")}</p>
                      <p className="text-[9px] text-violet-500 font-semibold mt-1"><i className="fas fa-tower-broadcast"></i> 4 channels</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-5 lg:grid-cols-1 xl:grid-cols-5 gap-2.5 sm:gap-3 mt-3">
                    {/* pipeline mini */}
                    <div className="card !rounded-xl p-3 sm:p-4 md:col-span-3 lg:col-span-1 xl:col-span-3">
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">Sales pipeline</p>
                        <span className="text-[9px] text-slate-400">Qualification → Won</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] w-16 text-slate-400 shrink-0">Qualification</span>
                          <div className="h-2 rounded-full transition-[width] duration-700 bg-blue-500/90" style={{ width: `${stats.stages[0]}%` }}></div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] w-16 text-slate-400 shrink-0">Proposal</span>
                          <div className="h-2 rounded-full transition-[width] duration-700 bg-violet-500/90" style={{ width: `${stats.stages[1]}%` }}></div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] w-16 text-slate-400 shrink-0">Negotiation</span>
                          <div className="h-2 rounded-full transition-[width] duration-700 bg-amber-500/90" style={{ width: `${stats.stages[2]}%` }}></div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] w-16 text-slate-400 shrink-0">Closed Won</span>
                          <div className="h-2 rounded-full transition-[width] duration-700 bg-emerald-500/90" style={{ width: `${stats.stages[3]}%` }}></div>
                        </div>
                      </div>
                    </div>
                    {/* AI insight */}
                    <div className="card !rounded-xl p-3 sm:p-4 md:col-span-2 lg:col-span-1 xl:col-span-2 bg-slate-50 dark:bg-slate-900 !border-blue-100 dark:!border-blue-900/50">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center"><i className="fas fa-microchip text-white text-[10px]"></i></span>
                        <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">AI insight</p>
                        <span className="ml-auto inline-flex items-center gap-1 text-[9px] font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                          <span className="stream-label">{streamLabel}</span>
                        </span>
                      </div>
                      <p className="text-[10px] leading-relaxed text-slate-500 dark:text-slate-400 min-h-[8.2em] sm:min-h-[4.9em] md:min-h-[8.2em] lg:min-h-[4.9em] xl:min-h-[8.2em]">
                        {insight}
                        <span className="type-cursor" aria-hidden="true"></span>
                      </p>
                      <div className="flex gap-1.5 mt-2.5">
                        <span className="text-[9px] font-semibold text-white bg-blue-600 rounded-md px-2 py-1">Schedule</span>
                        <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-md px-2 py-1">Later</span>
                      </div>
                    </div>
                  </div>

                  {/* live activity feed (simulated) */}
                  <div className="card !rounded-xl p-3 sm:p-4 mt-2.5 sm:mt-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 animate-pulse"></span>
                        </span>
                        <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">Live activity</p>
                      </div>
                      <span className="text-[9px] text-slate-400">All channels · sample data</span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5">
                      {log.map((entry) => (
                        <li key={entry.id} className="log-line on">
                          <i className={entry.icon}></i>
                          <span>{entry.text}</span>
                          <span className="log-time">{entry.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
