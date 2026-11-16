import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Sections";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "EternityCRM pricing — compare Starter, Essential, Plus and Enterprise plans for sales, conversations, campaigns and AI.",
  alternates: { canonical: "/pricing" },
};

type CellValue = true | string;

interface Plan {
  name: string;
  price: string;
  period: string;
  audience: string;
  discount?: string;
  lead?: string;
  features: string[];
  communication?: string[];
  highlighted?: boolean;
  cta: string;
  href: string;
}

const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$280",
    period: "Per year · 1 seat",
    audience: "Small businesses",
    discount: "53.33% off",
    features: [
      "Quick Mode",
      "AI Analyst",
      "Personal Assistant",
      "Campaign management",
      "Campaign agents",
      "Basic reports and analytics",
      "Feedback collection",
      "Customer lists",
      "Duplicate lead review",
    ],
    communication: ["SMS", "WhatsApp", "Phone calls", "Email", "Wallet and credits"],
    cta: "Get started",
    href: "/#demo",
  },
  {
    name: "Essential",
    price: "$840",
    period: "Per year · 3 seats",
    audience: "Growing businesses",
    discount: "53.33% off",
    lead: "Everything in Starter, plus",
    features: [
      "Team chats",
      "Calendar and meetings",
      "User time management",
      "Leads, accounts and contacts",
      "Basic B2B pipeline",
      "AI Lead Journey Agent",
      "Profile agents",
      "Advanced campaign analytics",
      "Spending analytics",
      "Enhanced reports",
    ],
    communication: ["All four communication channels"],
    cta: "Get started",
    href: "/#demo",
  },
  {
    name: "Plus",
    price: "$1,400",
    period: "Per year · 5 seats",
    audience: "Established businesses",
    discount: "53.33% off",
    lead: "Everything in Essential, plus",
    features: [
      "Corporate Mode",
      "Full B2B sales pipeline",
      "Opportunities management",
      "Customer journey mapping",
      "Advanced AI journey management",
      "Advanced campaign automation",
      "Event ticketing",
      "Organization-wide management",
      "Advanced reporting and analytics",
    ],
    communication: ["All four communication channels"],
    highlighted: true,
    cta: "Get started",
    href: "/#demo",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "Custom seats · Custom billing",
    audience: "Large organizations",
    lead: "Complete organizational control",
    features: [
      "Multiple provider accounts",
      "SMS, WhatsApp, call and email providers",
      "Provider credentials and verification",
      "Default provider selection",
      "Unlimited or custom seats",
      "Multiple departments",
      "Custom AI agents",
      "Custom sales and customer journeys",
      "Advanced campaign automation",
      "Enterprise analytics",
      "Custom integrations",
      "Advanced access controls",
      "Customer-managed cloud options",
      "Self-hosted deployment",
      "Dedicated deployment and support",
    ],
    cta: "Talk to sales",
    href: "mailto:info@eternitycrm.com",
  },
];

const COMPARISON: { feature: string; values: [CellValue, CellValue, CellValue, CellValue] }[] = [
  { feature: "Accounts / Users", values: ["1 / 1", "3 / 3", "5 / 5", "Custom"] },
  { feature: "SMS", values: [true, true, true, true] },
  { feature: "WhatsApp", values: [true, true, true, true] },
  { feature: "Phone Calls", values: [true, true, true, true] },
  { feature: "Email Communication", values: [true, true, true, true] },
  { feature: "AI Analyst", values: [true, true, true, "Full"] },
  { feature: "Personal Assistant", values: [true, true, true, "Full"] },
  { feature: "Campaign Agents", values: [true, true, true, "Custom"] },
  { feature: "Team Chats", values: ["—", true, true, true] },
  { feature: "Corporate Mode", values: ["—", "—", true, "Full"] },
  { feature: "B2B Sales Pipeline", values: ["—", "Basic", "Full", "Custom"] },
  { feature: "Lead Sharing", values: ["—", true, true, true] },
  { feature: "Sales Person Transfer", values: ["—", true, true, true] },
  { feature: "Account Transfer", values: ["—", true, true, true] },
  { feature: "Sales Account Sharing", values: ["—", true, true, true] },
  { feature: "Calendar & Meetings", values: ["—", true, true, "Full"] },
  { feature: "Customer Journey Mapping", values: ["—", "AI-assisted", true, "Custom"] },
  { feature: "Event Ticketing", values: ["—", "—", true, true] },
  { feature: "Reports & Analytics", values: ["Basic", "Advanced", "Advanced", "Custom"] },
  { feature: "Duplicate Lead Review", values: ["—", true, true, true] },
];

function Check() {
  return (
    <span
      className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400"
      aria-label="Included"
    >
      <i className="fas fa-check text-[10px]" aria-hidden="true"></i>
    </span>
  );
}

function FeatureCell({ value }: { value: CellValue }) {
  if (value === "—") {
    return (
      <span className="text-slate-300 dark:text-slate-600" aria-label="Not included">
        —
      </span>
    );
  }
  if (value === true) return <Check />;
  return <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{value}</span>;
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={`card card-hover relative flex flex-col p-6 md:p-7 ${
        plan.highlighted ? "ring-2 ring-blue-500/40 dark:ring-blue-400/40" : ""
      }`}
    >
      {plan.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-md">
          Recommended
        </span>
      )}

      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{plan.name}</h3>
      <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-0.5">{plan.audience}</p>

      <p className="mt-5 flex flex-wrap items-center gap-2.5">
        <span className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {plan.price}
        </span>
        {plan.discount && (
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
            {plan.discount}
          </span>
        )}
      </p>
      <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-1">{plan.period}</p>

      <a
        href={plan.href}
        className={`${plan.highlighted ? "btn-primary" : "btn-secondary"} w-full mt-6 text-sm`}
      >
        {plan.cta}
      </a>

      {plan.lead && (
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500 mt-7 mb-3">
          {plan.lead}
        </p>
      )}

      <ul className={`space-y-2.5 text-sm ${plan.lead ? "" : "mt-7"}`}>
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300">
            <i className="fas fa-check text-[10px] text-emerald-500 mt-1.5 shrink-0" aria-hidden="true"></i>
            <span className="leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>

      {plan.communication && (
        <>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500 mt-6 mb-3">
            Communication
          </p>
          <ul className="space-y-2.5 text-sm">
            {plan.communication.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300">
                <i className="fas fa-check text-[10px] text-emerald-500 mt-1.5 shrink-0" aria-hidden="true"></i>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}

export default function PricingPage() {
  return (
    <>
      <Navbar linkPrefix="/" />

      <main>
        {/* Intro */}
        <section className="relative overflow-hidden pt-32 md:pt-40 pb-10 md:pb-14 px-4 sm:px-6">
          <div className="glow w-[420px] h-[420px] bg-blue-400/25 dark:bg-blue-600/20 top-[-180px] left-1/2 -translate-x-1/2"></div>
          <div className="glow w-[320px] h-[320px] bg-violet-400/20 dark:bg-violet-600/20 top-[-80px] right-[-120px]"></div>
          <div className="relative max-w-3xl mx-auto text-center">
            <p className="eyebrow justify-center">
              <i className="fas fa-tags"></i> Pricing
            </p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              EternityCRM — Choose your <span className="text-gradient">growth plan.</span>
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed mt-5">
              Annual billing · Communication credits purchased separately.
            </p>
          </div>
        </section>

        {/* Pricing cards */}
        <section className="px-4 sm:px-6 pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-2 xl:grid-cols-4 items-stretch">
            {PLANS.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>
        </section>

        {/* Feature comparison */}
        <section className="border-y border-slate-100 dark:border-slate-800/70 bg-white/80 dark:bg-slate-950/50 py-16 md:py-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 md:mb-12">
              <p className="eyebrow justify-center">
                <i className="fas fa-table-list"></i> Compare plans
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Every feature, side by side.
              </h2>
            </div>

            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800">
                      <th scope="col" className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                        Features
                      </th>
                      {PLANS.map((plan, i) => (
                        <th
                          key={plan.name}
                          scope="col"
                          className={`px-4 py-4 text-center ${i === 2 ? "bg-blue-50/70 dark:bg-blue-950/30" : ""}`}
                        >
                          <span className="block text-sm font-bold text-slate-900 dark:text-white">{plan.name}</span>
                          <span className="block text-[11px] font-medium text-slate-400 dark:text-slate-500 mt-0.5">
                            {plan.price === "Custom" ? "Custom pricing" : `${plan.price}/year`}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {COMPARISON.map((row) => (
                      <tr
                        key={row.feature}
                        className="transition hover:bg-slate-50/80 dark:hover:bg-slate-900/40"
                      >
                        <th
                          scope="row"
                          className="px-5 py-3.5 text-left font-medium text-slate-600 dark:text-slate-300"
                        >
                          {row.feature}
                        </th>
                        {row.values.map((value, i) => (
                          <td
                            key={`${row.feature}-${i}`}
                            className={`px-4 py-3.5 text-center ${i === 2 ? "bg-blue-50/50 dark:bg-blue-950/20" : ""}`}
                          >
                            <FeatureCell value={value} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Notes */}
        <section className="px-4 sm:px-6 py-16 md:py-20">
          <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-2">
            <div className="card p-6 md:p-8">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                <i className="fas fa-user-plus text-blue-500"></i> Additional seats
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-3">
                Plus includes five seats. Organizations requiring more than five seats can request
                customized pricing for each additional seat. Enterprise pricing is negotiated according to
                seats, infrastructure and organizational requirements.
              </p>
            </div>
            <div className="card p-6 md:p-8">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                <i className="fas fa-wallet text-blue-500"></i> Communication credits
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-3">
                SMS, WhatsApp, calls and email usage credits are purchased separately through the
                communication wallet.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer linkPrefix="/" />
    </>
  );
}
