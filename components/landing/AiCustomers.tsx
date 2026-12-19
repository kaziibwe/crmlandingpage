"use client";

/** "Coming soon" teaser for the AI customer-acquisition product. */

const STEPS = [
  { icon: "fas fa-magnifying-glass", title: "Finds prospects", text: "AI searches for businesses that match your ideal customer.", stage: "At launch" },
  { icon: "fas fa-comments", title: "Starts the conversation", text: "It reaches out, answers questions and qualifies their interest.", stage: "At launch" },
  { icon: "fas fa-calendar-check", title: "Books the first meeting", text: "AI books it in your calendar, and your sales team runs the meeting.", stage: "At launch" },
  { icon: "fas fa-headset", title: "Joins and learns", text: "AI sits in on your team's meetings, with attendees' consent, and learns how they go.", stage: "Next" },
  { icon: "fas fa-handshake", title: "Takes over the meetings", text: "AI runs the meetings itself and follows up until the deal is agreed.", stage: "Later" },
  { icon: "fas fa-money-check-dollar", title: "Delivers a converted customer", text: "You receive a fully converted customer who has paid.", stage: "Later" },
];

const WAITLIST_MESSAGE = "I'd like early access to the AI that finds customers for me.";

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
          <p className="eyebrow justify-center"><i className="fas fa-rocket"></i> Coming soon</p>
          <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">AI that finds you customers.</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg leading-relaxed">Tell us who you sell to. The AI finds them, talks to them and books your first meeting. Your team runs the meetings at first. Later, the AI learns from them and takes over, all the way to payment.</p>
        </div>

        <ol className="reveal mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-3" data-delay="1">
          {STEPS.map((step) => (
            <li key={step.title} className={`card p-5 ${step.stage !== "At launch" ? "!border-dashed" : ""}`}>
              <span className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/60 flex items-center justify-center"><i className={`${step.icon} text-violet-500`}></i></span>
              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-500 mt-4">{step.stage}</p>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white mt-1">{step.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{step.text}</p>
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
