"use client";

/** AI customer acquisition: you work with AI today; soon it works alone. */

const STEPS = [
  { icon: "fas fa-magnifying-glass", title: "Find leads", now: "You and AI search for businesses that match your ideal customer.", soon: "AI finds them on its own." },
  { icon: "fas fa-filter", title: "Sort them", now: "AI helps you sort leads and see who is interested.", soon: "AI sorts and qualifies every lead." },
  { icon: "fas fa-bullhorn", title: "Run campaigns", now: "You run campaigns with AI helping you reach your leads.", soon: "AI runs the campaigns and follows up." },
  { icon: "fas fa-calendar-check", title: "Meet interested people", now: "Your team attends the meeting, with AI's support.", soon: "AI attends the meeting on its own." },
  { icon: "fas fa-money-check-dollar", title: "Handle paying customers", now: "You send payment links and follow up with customers, with AI's help.", soon: "AI takes each deal through to payment and looks after the paying customer." },
];

const WAITLIST_MESSAGE = "I'd like early access to the AI that finds paying customers for me.";

/** Pre-fills the demo form so waitlist requests are recognisable in the CRM. */
function prefillWaitlist() {
  const field = document.getElementById("f_msg") as HTMLTextAreaElement | null;
  if (field && !field.value.trim()) field.value = WAITLIST_MESSAGE;
}

export default function AiCustomers() {
  return (
    <section id="ai-customers" className="py-20 md:py-28 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <div className="reveal text-center max-w-2xl mx-auto">
          <p className="eyebrow justify-center"><i className="fas fa-rocket"></i> Now and coming soon</p>
          <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">AI that finds you paying customers.</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg leading-relaxed">Today your team works with AI on every step. Soon, AI will do all of these steps on its own.</p>
        </div>

        <ol className="reveal mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-3" data-delay="1">
          {STEPS.map((step) => (
            <li key={step.title} className="card p-5 flex flex-col">
              <span className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/60 flex items-center justify-center"><i className={`${step.icon} text-violet-500`}></i></span>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white mt-4">{step.title}</h3>
              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-500 mt-4">Available now</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4 leading-relaxed flex-1">{step.now}</p>
              <div className="border-t border-dashed border-slate-200 dark:border-slate-700 pt-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-violet-500">Coming soon</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{step.soon}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="reveal mt-10 text-center" data-delay="2">
          <a href="#demo" onClick={prefillWaitlist} className="btn-primary">Join the waitlist <i className="fas fa-arrow-right text-sm"></i></a>
        </div>
      </div>
    </section>
  );
}
