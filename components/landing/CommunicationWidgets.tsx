"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { CRM_WIDGET_COMPANY, CRM_WIDGET_SCRIPT } from "@/lib/crmWidget";

const WHATSAPP_NUMBER = "256709354722";
const WHATSAPP_MESSAGE = "Hello Eternity CRM, I would like to know your services.";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export default function CommunicationWidgets() {
  const pathname = usePathname();

  // Keep the marketing widgets out of the admin portal.
  if (pathname?.startsWith("/eternitycrmadmin")) return null;

  return (
    <>
      {/* WhatsApp — bottom left, mirroring the CRM communication widget on the right */}
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with EternityCRM on WhatsApp"
        className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        <i className="fab fa-whatsapp text-3xl" aria-hidden="true"></i>
      </a>

      {/* CRM communication popup widget — fixes itself bottom right */}
      <Script
        src={CRM_WIDGET_SCRIPT}
        data-company={CRM_WIDGET_COMPANY}
        strategy="afterInteractive"
      />
    </>
  );
}
