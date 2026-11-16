/**
 * Bridge between the website demo form and the CRM communication widget
 * (https://crm.eternitycrm.com/cdn/widget.js, embedded in app/layout.tsx).
 *
 * The widget exposes no public JS API, so we reuse what it already talks to:
 *  - the session id it keeps in localStorage ("rag_session_id")
 *  - the lead endpoint it posts visitor details to (/api/cdn/lead)
 *  - its own chat input/send button, so the demo request lands in the conversation
 */

export const CRM_WIDGET_ORIGIN = "https://crm.eternitycrm.com";
export const CRM_WIDGET_COMPANY = "11111111-1111-4111-8111-111111111111";
export const CRM_WIDGET_SCRIPT = `${CRM_WIDGET_ORIGIN}/cdn/widget.js`;

export interface DemoRequest {
  name: string;
  email: string;
  whatsapp: string;
  company: string;
  country: string;
  size: string;
  message: string;
}

function generateSessionId(): string {
  const c = globalThis.crypto;
  if (c && "randomUUID" in c) return c.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ch) => {
    const r = (Math.random() * 16) | 0;
    const v = ch === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/** The widget's own conversation id, so the demo request continues the same chat. */
function widgetSessionId(): string {
  try {
    const existing = localStorage.getItem("rag_session_id");
    if (existing) return existing;
    const id = generateSessionId();
    localStorage.setItem("rag_session_id", id);
    return id;
  } catch {
    return generateSessionId();
  }
}

/** Same keys the widget reads, so this visitor is recognised on later visits. */
function rememberVisitor(demo: DemoRequest) {
  try {
    localStorage.setItem("rag_visitor_name", demo.name);
    localStorage.setItem("rag_visitor_email", demo.email);
    localStorage.setItem("rag_visitor_whatsapp", demo.whatsapp);
    // The demo form already collected these details, so don't make the widget ask again.
    localStorage.setItem("rag_profile_skipped", "1");
  } catch {
    /* storage blocked — the widget simply won't remember them */
  }
}

function waitFor<T extends Element>(selector: string, timeoutMs: number): Promise<T | null> {
  return new Promise((resolve) => {
    const found = document.querySelector<T>(selector);
    if (found) return resolve(found);

    const started = Date.now();
    const timer = window.setInterval(() => {
      const el = document.querySelector<T>(selector);
      if (el) {
        window.clearInterval(timer);
        resolve(el);
      } else if (Date.now() - started > timeoutMs) {
        window.clearInterval(timer);
        resolve(null);
      }
    }, 100);
  });
}

/** One-line summary of the demo request, sent as the visitor's first chat message. */
export function demoSummary(demo: DemoRequest): string {
  return [
    `Demo request — ${demo.name}`,
    `Email: ${demo.email}`,
    `WhatsApp: ${demo.whatsapp}`,
    demo.company && `Company: ${demo.company}`,
    demo.country && `Country: ${demo.country}`,
    demo.size && `Team size: ${demo.size}`,
    demo.message && `Interested in: ${demo.message}`,
  ]
    .filter(Boolean)
    .join(" · ");
}

/**
 * Submits the demo request through the CRM widget: opens the chat, saves the
 * visitor as a lead on the widget's session, and sends the details as a message.
 * Returns false when the widget is unavailable, so the caller can fall back.
 */
export async function submitDemoThroughWidget(demo: DemoRequest): Promise<boolean> {
  if (typeof window === "undefined") return false;

  const launcher = await waitFor<HTMLButtonElement>(".rag-widget-btn", 6000);
  if (!launcher) return false;

  const sessionId = widgetSessionId();
  rememberVisitor(demo);

  const panel = document.querySelector(".rag-widget-panel");
  if (!panel?.classList.contains("open")) launcher.click();

  const leadUrl = `${CRM_WIDGET_ORIGIN}/api/cdn/lead?company=${encodeURIComponent(CRM_WIDGET_COMPANY)}`;
  void fetch(leadUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      session_id: sessionId,
      source: "message",
      name: demo.name,
      email: demo.email,
      whatsapp: demo.whatsapp,
    }),
  }).catch(() => {});

  const input = await waitFor<HTMLTextAreaElement>("#ragInput", 4000);
  const sendBtn = document.querySelector<HTMLButtonElement>("#ragSendBtn");
  if (input && sendBtn) {
    input.value = demoSummary(demo);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    sendBtn.click();
  }

  return true;
}
