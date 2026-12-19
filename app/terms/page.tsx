import type { Metadata } from "next";
import LegalDocument from "@/components/landing/LegalDocument";
import { EFFECTIVE_DATE, TERMS } from "./content";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms and conditions for using EternityCRM, the AI-powered Customer Relationship Management platform.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalDocument title="Terms & Conditions" effectiveDate={EFFECTIVE_DATE} content={TERMS} />;
}
