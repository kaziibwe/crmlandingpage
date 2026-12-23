import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import Navbar from "@/components/landing/Navbar";
import Reveal from "@/components/landing/Reveal";
import { Footer } from "@/components/landing/Sections";

const MEET_URL = "https://meet.eternitycrm.com";

export const metadata: Metadata = {
  title: "EternityMeet with AI Assistant Tom",
  description:
    "Video meetings in your browser with AI Assistant Tom. Live notes, spoken answers and minutes the moment the call ends. Consent first, no app to install.",
  alternates: { canonical: "/eternitymeet" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/eternitymeet`,
    title: "EternityMeet with AI Assistant Tom — Meetings that write their own minutes",
    description:
      "Join from a link. Tom takes live notes, answers questions out loud and writes the minutes when the call ends. Consent first.",
  },
};

const FAQ: { q: string; a: string }[] = [
  { q: "Do guests need an account?", a: "No. People join from a link in the browser, on a phone or a computer. No app install and no account is needed to join. Hosts get a private host link." },
  { q: "Does everyone get recorded?", a: "No audio or video recording is stored. The AI works from transcribed text, and only for people who agreed to it." },
  { q: "Can I turn the AI off?", a: "Yes. The meeting creator chooses whether AI Assistant Tom is on or off for each meeting. The default is on." },
  { q: "What happens if the meeting is not using AI?", a: "Then there is no consent notice and no transcription. You join and use your microphone as in any normal video call, with no extra steps. The agree-or-join-without-microphone choice only appears in meetings where the creator has switched AI Assistant Tom on." },
  { q: "What if someone does not want to be transcribed?", a: "They choose “Join without microphone”. They can still watch, use their camera, share their screen and chat. If they later want to speak, they first tick a box agreeing to AI transcription." },
  { q: "Which languages does it support?", a: "Tom tries to follow the language being spoken. Accuracy varies, especially in noisy rooms, so we do not promise a fixed list of languages." },
  { q: "Can I delete a meeting's AI data?", a: "Yes. Data can be deleted per meeting, and an automatic retention period can be set. Stored transcripts and minutes are encrypted at rest." },
  { q: "Does it work on mobile?", a: "Yes. EternityMeet works in the browser on small phones as well as on computers." },
  { q: "Where is data processed?", a: "Meetings run on Eternity's own servers in its own AWS account. To turn speech into text and notes, speech is sent to Google's Gemini service. The AI does not run fully offline." },
  { q: "Can Tom speak out loud?", a: "Yes, when someone who agreed to the AI asks. Tom is muted by default and only speaks when asked. Spoken answers are on only when the operator has enabled them, and every answer also appears as text in the notes panel." },
  { q: "Is the EternityCRM integration ready?", a: "Not yet. It is coming soon. EternityMeet is live and usable on its own today." },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const FEATURES = [
  { icon: "fa-list-check", color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/60", title: "Live notes", text: "A notes panel inside the meeting shows a running summary, topics, decisions, action items and things worth noting. It refreshes about every minute and is marked “live, may change”." },
  { icon: "fa-microphone-lines", color: "text-violet-500", bg: "bg-violet-50 dark:bg-violet-950/60", title: "Ask Tom by voice", text: "Say “Assistant, …” or “AI, …”. Tom answers from the agenda, the notes and the recent conversation. If something was not discussed, it says so instead of guessing." },
  { icon: "fa-file-lines", color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-950/60", title: "Automatic minutes", text: "When the meeting ends, full minutes are written for you on a shareable page: summary, decisions and action items per person." },
  { icon: "fa-users-viewfinder", color: "text-cyan-500", bg: "bg-cyan-50 dark:bg-cyan-950/60", title: "Per-speaker transcription", text: "Each person who agreed is transcribed from their own audio track. The notes say who said what, even when people talk at the same time." },
  { icon: "fa-clipboard-check", color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-950/60", title: "Agenda check", text: "Put the agenda in the meeting description. Ask “Did we skip anything on the agenda?” and Tom tells you." },
  { icon: "fa-mobile-screen", color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/60", title: "Works on any phone", text: "Camera, microphone, screen sharing, chat and a people list, all in the browser. It works on small phones too." },
];

const AUDIENCES = [
  { t: "Sales teams and account managers", d: "Calls that turn into follow-ups, with decisions and owners written down." },
  { t: "Small businesses and agencies", d: "Client calls that stay on record, without anyone taking notes." },
  { t: "Support and onboarding teams", d: "Sessions where nothing agreed gets forgotten." },
  { t: "Managers of recurring meetings", d: "Same agenda every week. Ask Tom what has not been covered yet." },
  { t: "Anyone who hates writing minutes", d: "The minutes exist when the call ends." },
];

const BENEFITS = [
  ["Nobody writes minutes again.", "They exist when the call ends."],
  ["Latecomers catch up.", "Ask Tom what you missed."],
  ["Nothing gets lost.", "Decisions and action items are recorded, and each has an owner."],
  ["Meetings stay on agenda.", "Tom can say what has not been covered yet."],
  ["People stay in control.", "Consent first, visible AI, host controls."],
  ["Simple.", "One link, no installs, works on a phone."],
  ["Runs on Eternity's own infrastructure.", "Plugs into EternityCRM and other apps through an API. CRM integration is coming soon."],
];

const PRIVACY_POINTS = [
  ["The creator decides.", "AI is chosen per meeting by whoever creates it. The default is on."],
  ["You can still take part.", "Without a microphone you can watch, use your camera, share your screen and chat. To speak later, tick a box agreeing to AI transcription first."],
  ["Everyone can see it.", "A banner tells the room that the AI is on and who is covered."],
  ["Notes are not public.", "Only people who agreed, and the host, can see the live notes."],
  ["You can delete.", "Stored transcripts and minutes are encrypted at rest. Data can be deleted per meeting, and an automatic retention period can be set."],
  ["Host controls.", "The host can tell Tom to stay text-only, and can end the meeting for everyone."],
];

function Person({ name }: { name: string }) {
  return (
    <div className="relative aspect-[4/5] sm:aspect-[4/3] rounded-2xl bg-[#2a2622] flex items-center justify-center">
      <span className="w-12 h-12 rounded-full bg-[#4a3f35] flex items-center justify-center"><i className="fas fa-user text-[#dcd0c0]"></i></span>
      <span className="absolute left-2 bottom-2 flex items-center gap-1.5 text-[10px] text-stone-100 bg-black/55 rounded-lg px-2 py-1"><i className="fas fa-microphone-slash text-red-300 text-[9px]"></i>{name}</span>
    </div>
  );
}

export default function EternityMeetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <Navbar linkPrefix="/" />
      <Reveal />

      <main>
        {/* 1. Hero */}
        <section id="top" className="relative overflow-hidden pt-32 md:pt-40 pb-16 md:pb-24 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <p className="eyebrow"><i className="fas fa-wand-magic-sparkles"></i> EternityMeet with AI Assistant Tom</p>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.05]">
                Meetings that <span className="text-gradient">write their own minutes.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 leading-relaxed mt-6 max-w-xl">
                Join from a link. Tom listens, takes notes and answers questions out loud. When the call ends, the minutes are ready.
              </p>
              <div className="flex flex-col sm:flex-row gap-3.5 mt-9">
                <a href={MEET_URL} className="btn-primary">Start a meeting</a>
                <a href="#how" className="btn-secondary">See how it works</a>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-7 text-sm text-slate-500 dark:text-slate-400">
                {["No app to install", "No account needed to join", "Works on any phone"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><i className="fas fa-circle-check text-blue-500"></i>{t}</li>
                ))}
              </ul>
            </div>

            {/* Mock meeting + live notes (mirrors the real EternityMeet room) */}
            <div className="reveal mockup !bg-[#1c1917] !border-stone-700" data-delay="2" role="img" aria-label="Illustration of an EternityMeet room: three tiles, one for AI Assistant Tom, an AI transcribing badge, a live notes panel with a spoken answer, and the call controls.">
              <div className="mockup-bar !bg-[#26221f] !border-stone-700" aria-hidden="true">
                <span className="mockup-dot bg-red-400"></span><span className="mockup-dot bg-amber-400"></span><span className="mockup-dot bg-emerald-400"></span>
                <span className="ml-3 text-[11px] text-stone-400">meet.eternitycrm.com</span>
              </div>
              <div className="p-3 sm:p-4 space-y-3" aria-hidden="true">
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="rounded-full bg-[#2a2622] text-stone-100 px-3 py-1.5">EternityMeet</span>
                  <span className="rounded-full bg-[#2a2622] text-emerald-300 px-3 py-1.5 ml-auto"><span className="mr-1">●</span>AI transcribing</span>
                  <span className="rounded-full bg-[#2a2622] text-stone-100 w-8 h-7 flex items-center justify-center"><i className="fas fa-user text-[10px]"></i></span>
                  <span className="text-stone-400 hidden sm:inline">3 live</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <Person name="Amina" />
                  <Person name="Daniel" />
                  <div className="relative aspect-[4/5] sm:aspect-[4/3] rounded-2xl bg-[#2a2622] flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8b6fe8] to-[#e8b88a] flex items-center justify-center"><i className="fas fa-wand-magic-sparkles text-white"></i></span>
                    <span className="absolute left-2 bottom-2 flex items-center gap-1.5 text-[10px] text-stone-100 bg-black/55 rounded-lg px-2 py-1"><i className="fas fa-microphone-slash text-red-300 text-[9px]"></i>AI Assistant Tom</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#26221f] border border-stone-700 p-3.5 text-xs">
                  <p className="flex items-center gap-2 text-stone-100"><span className="font-bold text-sm">✦ AI</span><span className="text-[10px] text-emerald-300">live · updated 1 min ago · may change</span></p>
                  <span className="inline-block mt-2.5 rounded-full bg-[#f5b86b] text-stone-900 text-[11px] font-semibold px-3 py-1">Notes</span>
                  <p className="text-[10px] font-bold text-[#f5b86b] mt-3">Asked the assistant</p>
                  <p className="text-stone-100 mt-1"><strong>Grace:</strong> what did we decide about the budget?</p>
                  <div className="flex gap-2.5 mt-2 pt-2 border-t border-stone-700">
                    <span className="h-fit rounded-full bg-[#2a2622] border border-stone-600 text-stone-300 text-[10px] px-2 py-0.5">Spoken</span>
                    <p className="text-stone-200 leading-relaxed">Keep the budget as drafted and review it next week. Daniel will send the updated plan by Friday.</p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="flex items-center gap-2 rounded-full bg-[#26221f] p-2">
                    <span className="w-9 h-9 rounded-full bg-[#f4b4b4] text-[#3b1d1d] flex items-center justify-center text-xs"><i className="fas fa-video-slash"></i></span>
                    <span className="w-9 h-9 rounded-full bg-[#f4b4b4] text-[#3b1d1d] flex items-center justify-center text-xs"><i className="fas fa-microphone-slash"></i></span>
                    <span className="w-9 h-9 rounded-full bg-[#3a342f] text-stone-100 flex items-center justify-center text-xs"><i className="fas fa-display"></i></span>
                    <span className="w-9 h-9 rounded-full bg-[#3a342f] text-stone-100 flex items-center justify-center text-xs"><i className="fas fa-wand-magic-sparkles"></i></span>
                    <span className="w-9 h-9 rounded-full bg-[#3a342f] text-stone-100 flex items-center justify-center text-xs"><i className="fas fa-comment"></i></span>
                    <span className="w-12 h-9 rounded-full bg-red-600 text-white flex items-center justify-center text-xs"><i className="fas fa-phone-slash"></i></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. How it works */}
        <section id="how" className="py-20 md:py-28 px-4 sm:px-6 bg-white dark:bg-slate-950/60 border-y border-slate-100 dark:border-slate-800/70">
          <div className="max-w-6xl mx-auto">
            <div className="reveal text-center max-w-2xl mx-auto">
              <p className="eyebrow justify-center"><i className="fas fa-route"></i> How it works</p>
              <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">Three steps. No setup.</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg leading-relaxed">Start a meeting, share the link, and let Tom handle the notes.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mt-12">
              {[
                ["Create a link", "Start a meeting and share the link. You get a private host link. Choose whether Tom is on or off for this meeting.", "fa-link"],
                ["Join and agree", "Guests open the link in their browser. In an AI meeting, each person sees a clear notice and chooses to agree or to join without a microphone.", "fa-hand-pointer"],
                ["Tom does the rest", "Tom takes notes, answers questions when asked, and writes the minutes when the meeting ends.", "fa-wand-magic-sparkles"],
              ].map(([t, d, ic], i) => (
                <div key={t} className="reveal card card-hover p-6" data-delay={String(i + 1)}>
                  <span className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">{i + 1}</span>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white mt-4"><i className={`fas ${ic} text-blue-500 mr-2`}></i>{t}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Features */}
        <section id="features" className="py-20 md:py-28 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="reveal text-center max-w-2xl mx-auto">
              <p className="eyebrow justify-center"><i className="fas fa-wand-magic-sparkles"></i> What Tom does</p>
              <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">A calm note-taker in every meeting.</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg leading-relaxed">Tom joins as a visible participant with its own tile, so everyone can see it is there.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
              {FEATURES.map((f, i) => (
                <div key={f.title} className="reveal card card-hover p-6" data-delay={String((i % 3) + 1)}>
                  <span className={`w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center`}><i className={`fas ${f.icon} ${f.color}`}></i></span>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white mt-4">{f.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
            <p className="reveal text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-8 max-w-3xl mx-auto text-center">
              Good manners are built in. Tom is muted by default and only speaks when asked. It waits for a quiet moment, stops if people talk over it, and continues when someone says “Assistant, continue”. Answers are short, about two sentences. Every spoken answer also appears as text in the notes panel.
            </p>
          </div>
        </section>

        {/* 4. Example */}
        <section id="example" className="py-20 md:py-28 px-4 sm:px-6 bg-white dark:bg-slate-950/60 border-y border-slate-100 dark:border-slate-800/70">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <p className="eyebrow"><i className="fas fa-comments"></i> See it in a meeting</p>
              <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">Just ask. Tom answers in a sentence or two.</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg leading-relaxed">Joined late? Lost track of the budget talk? Ask out loud. Tom answers from the notes so far, so follow-ups like “repeat that” work too.</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">Other things you can ask: “Did we skip anything on the agenda?”, “I joined late, what did I miss?”, “Who created this meeting?”</p>
            </div>
            <div className="reveal mockup p-5" data-delay="2" role="img" aria-label="Example conversation. A participant asks Assistant what was decided about the budget. Tom replies that the group agreed to keep the budget as drafted and review it next week, and that Daniel will send the updated plan by Friday.">
              <div aria-hidden="true">
                <span className="chip bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 uppercase tracking-wider text-[10px]">Example</span>
                <div className="mt-4 space-y-3.5 text-sm">
                  <div className="max-w-[88%]"><p className="text-[11px] font-bold text-slate-400 mb-1">Grace</p><p className="rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-4 py-2.5">“Assistant, what did we decide about the budget?”</p></div>
                  <div className="max-w-[88%] ml-auto"><p className="text-[11px] font-bold text-blue-600 dark:text-blue-400 mb-1 text-right"><i className="fas fa-wand-magic-sparkles mr-1"></i>AI Assistant Tom</p><p className="rounded-2xl bg-blue-600 text-white px-4 py-2.5">You agreed to keep the budget as drafted and review it next week. Daniel will send the updated plan by Friday.</p></div>
                  <div className="max-w-[88%]"><p className="text-[11px] font-bold text-slate-400 mb-1">Grace</p><p className="rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-4 py-2.5">“Assistant, repeat that.”</p></div>
                  <div className="max-w-[88%] ml-auto"><p className="text-[11px] font-bold text-blue-600 dark:text-blue-400 mb-1 text-right"><i className="fas fa-wand-magic-sparkles mr-1"></i>AI Assistant Tom</p><p className="rounded-2xl bg-blue-600 text-white px-4 py-2.5">Keep the budget as drafted, review next week. Daniel sends the updated plan by Friday.</p></div>
                </div>
                <p className="text-[11px] text-slate-400 mt-5 pt-3 border-t border-slate-100 dark:border-slate-800">Illustrative example, not a customer story. Spoken answers also appear as text in the notes panel.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Privacy */}
        <section id="privacy" className="py-20 md:py-28 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="reveal rounded-3xl bg-slate-900 dark:bg-slate-900/80 dark:border dark:border-slate-800 px-6 py-12 md:px-12 md:py-16">
              <div className="max-w-2xl">
                <p className="eyebrow !text-blue-300"><i className="fas fa-shield-halved"></i> Privacy and consent</p>
                <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-white leading-tight">Nobody is transcribed without agreeing.</h2>
                <p className="text-slate-300 mt-4 text-lg leading-relaxed">The AI is visible, optional and under the host&apos;s control.</p>
              </div>
              <div className="grid lg:grid-cols-2 gap-10 mt-10 items-start">
                <div className="rounded-2xl bg-white dark:bg-slate-950 p-6" role="img" aria-label="Illustration of the notice shown when joining an AI meeting, with two buttons: Join and agree, and Join without microphone.">
                  <div aria-hidden="true">
                    <p className="font-bold text-slate-900 dark:text-white"><i className="fas fa-wand-magic-sparkles text-blue-500 mr-2"></i>This meeting uses an AI assistant</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">AI Assistant Tom transcribes people who agree, to make notes and minutes. Choose how you want to join.</p>
                    <div className="grid sm:grid-cols-2 gap-3 mt-5 text-sm font-semibold text-center">
                      <span className="rounded-xl bg-blue-600 text-white py-3">Join and agree</span>
                      <span className="rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 py-3">Join without microphone</span>
                    </div>
                  </div>
                </div>
                <ul className="space-y-4">
                  {PRIVACY_POINTS.map(([t, d]) => (
                    <li key={t} className="flex gap-3 text-[15px] text-slate-300 leading-relaxed">
                      <i className="fas fa-circle-check text-blue-400 mt-1"></i>
                      <span><strong className="text-white">{t}</strong> {d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-10 rounded-2xl border border-blue-300/30 bg-blue-400/10 p-5 text-[15px] text-slate-200 leading-relaxed">
                <strong className="text-white">Where your words go.</strong> Meetings run on Eternity&apos;s own servers, in its own AWS account. To turn speech into text and notes, speech is sent to Google&apos;s Gemini service. The AI does not run offline. No audio or video recording is stored.
              </p>
            </div>
          </div>
        </section>

        {/* 6. CRM — coming soon */}
        <section id="crm" className="py-20 md:py-28 px-4 sm:px-6 bg-white dark:bg-slate-950/60 border-y border-slate-100 dark:border-slate-800/70">
          <div className="max-w-5xl mx-auto">
            <div className="reveal rounded-3xl border-2 border-dashed border-blue-300 dark:border-blue-500/40 bg-blue-50/60 dark:bg-blue-950/20 p-8 md:p-12">
              <span className="inline-block rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-white">COMING SOON</span>
              <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight mt-4">For EternityCRM users</h2>
              <p className="text-slate-600 dark:text-slate-300 mt-4 text-lg leading-relaxed max-w-2xl">EternityMeet is live and works on its own today. We are now building the deeper link with EternityCRM, so a meeting can become a customer follow-up.</p>
              <div className="grid md:grid-cols-3 gap-4 mt-8">
                {[
                  ["fa-calendar-plus", "Meetings from the CRM", "Create a meeting from a customer record and share the join link."],
                  ["fa-arrow-right-to-bracket", "Notes flow back", "Summary and decisions attach to the customer record."],
                  ["fa-user-check", "Action items with owners", "Follow-ups land where your team already works."],
                ].map(([ic, t, d]) => (
                  <div key={t} className="card p-5">
                    <i className={`fas ${ic} text-blue-500`}></i>
                    <p className="font-bold text-slate-800 dark:text-white mt-3 text-sm">{t}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">{d}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-6 leading-relaxed">For developers: other apps can already create and manage meetings through a REST API (create a meeting, get a join link, see attendance via webhooks, end a meeting).</p>
            </div>
          </div>
        </section>

        {/* 7. Audiences + benefits */}
        <section id="who" className="py-20 md:py-28 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="reveal text-center max-w-2xl mx-auto">
              <p className="eyebrow justify-center"><i className="fas fa-people-group"></i> Who it is for</p>
              <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">Made for people who hate writing minutes.</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
              {AUDIENCES.map((a, i) => (
                <div key={a.t} className="reveal card card-hover p-6" data-delay={String((i % 3) + 1)}>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white">{a.t}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{a.d}</p>
                </div>
              ))}
            </div>
            <ol className="reveal grid md:grid-cols-2 gap-x-10 gap-y-5 mt-12 max-w-5xl mx-auto">
              {BENEFITS.map(([t, d], i) => (
                <li key={t} className="flex gap-3.5 items-start">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold flex items-center justify-center border border-blue-200 dark:border-blue-800">{i + 1}</span>
                  <span className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed"><strong className="text-slate-900 dark:text-white">{t}</strong> {d}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 8. Good to know */}
        <section className="pb-20 md:pb-28 px-4 sm:px-6">
          <div className="reveal max-w-4xl mx-auto rounded-3xl border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800/60 p-8 md:p-10">
            <h2 className="text-2xl font-bold text-amber-950 dark:text-amber-200"><i className="fas fa-circle-info mr-2 text-amber-500"></i>Good to know</h2>
            <p className="text-amber-900 dark:text-amber-200/80 mt-2">Tom is a helper, not a replacement for your judgement.</p>
            <ul className="mt-4 space-y-2 list-disc pl-5 text-amber-900 dark:text-amber-200/80 text-[15px] leading-relaxed">
              <li>AI can make mistakes. Check minutes and answers before acting on important items.</li>
              <li>Speech recognition can mishear names or switch language in noisy rooms. Headphones and a clear “Assistant, …” work best.</li>
              <li>Spoken answers take a few seconds.</li>
              <li>Voice answers are on only when the operator has enabled them.</li>
            </ul>
          </div>
        </section>

        {/* 9. Pricing */}
        <section id="pricing" className="py-20 md:py-28 px-4 sm:px-6 bg-white dark:bg-slate-950/60 border-y border-slate-100 dark:border-slate-800/70">
          <div className="max-w-4xl mx-auto">
            <div className="reveal text-center max-w-2xl mx-auto">
              <p className="eyebrow justify-center"><i className="fas fa-tags"></i> Pricing</p>
              <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">Free for individuals.</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg leading-relaxed">Organisations, talk to us and we will set you up.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-12">
              <div className="reveal card card-hover relative flex flex-col p-7 ring-2 ring-blue-500/40 dark:ring-blue-400/40" data-delay="1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Individuals</h3>
                <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-0.5">EternityMeet with AI Assistant Tom</p>
                <p className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">Free</p>
                <a href={MEET_URL} className="btn-primary w-full mt-6 text-sm">Start a meeting</a>
              </div>
              <div className="reveal card card-hover relative flex flex-col p-7" data-delay="2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Organisations</h3>
                <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-0.5">Teams, companies and agencies</p>
                <p className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">Contact us</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">Contact customer support using the form on our website.</p>
                <a href="/#demo" className="btn-secondary w-full mt-6 text-sm">Contact customer support</a>
              </div>
            </div>
          </div>
        </section>

        {/* 10. FAQ */}
        <section id="faq" className="py-20 md:py-28 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="reveal text-center">
              <p className="eyebrow justify-center"><i className="fas fa-circle-question"></i> FAQ</p>
              <h2 className="text-3xl md:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">Questions, answered plainly.</h2>
            </div>
            <div className="mt-10 space-y-3">
              {FAQ.map((item, i) => (
                <details key={item.q} className="reveal card group px-5 py-4 cursor-pointer" data-delay={String(Math.min(i + 1, 4))} open={i === 0}>
                  <summary className="flex items-center justify-between gap-4 list-none [&::-webkit-details-marker]:hidden">
                    <span className="text-sm md:text-base font-bold text-slate-800 dark:text-white">{item.q}</span>
                    <i className="fas fa-plus text-blue-500 text-xs shrink-0 transition-transform group-open:rotate-45"></i>
                  </summary>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-3">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Final CTA */}
        <section className="pb-20 md:pb-28 px-4 sm:px-6">
          <div className="reveal max-w-5xl mx-auto">
            <div className="rounded-3xl bg-blue-700 px-6 py-16 md:py-20 text-center">
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">Your next meeting can write its own minutes.</h2>
              <p className="text-blue-100 text-lg mt-4 max-w-xl mx-auto">Start a meeting, share the link, and let Tom take notes.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-9">
                <a href={MEET_URL} className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 font-semibold px-7 py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition">Start a meeting</a>
                <a href="#privacy" className="inline-flex items-center justify-center gap-2 border border-white/50 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/10 transition">Read about privacy</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer linkPrefix="/" />
    </>
  );
}
