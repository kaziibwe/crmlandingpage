import type { Metadata } from "next";
import LegalDocument from "@/components/landing/LegalDocument";
import { EFFECTIVE_DATE, PRIVACY } from "./content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How EternityCRM collects, uses, shares, and protects personal and business information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalDocument title="Privacy Policy" effectiveDate={EFFECTIVE_DATE} content={PRIVACY} />;
}
