import type { ReactNode } from "react";
import Navbar from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Sections";

/**
 * Shared shell for long legal pages: navbar, title, contents list, body, footer.
 * Markup understood in `content`:
 *   "## "  section heading      "### " subsection heading
 *   "- "   bullet               "1. "  numbered item
 * Blank lines separate blocks.
 */
interface LegalDocumentProps {
  title: string;
  effectiveDate: string;
  content: string;
}

const slug = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const LINK = /(https:\/\/eternitycrm\.com|info@eternitycrm\.com|\+256 785 557 587)/;

const linkClass = "font-semibold text-blue-600 dark:text-blue-400 hover:underline";

/** Turns the website, email and telephone number into links. */
function linkify(text: string): ReactNode {
  // split() with a capture group puts the matches at the odd indexes.
  return text.split(LINK).map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.startsWith("https")
      ? part
      : part.includes("@")
        ? `mailto:${part}`
        : `tel:${part.replace(/\s/g, "")}`;
    return (
      <a key={i} href={href} className={linkClass}>
        {part}
      </a>
    );
  });
}

/** Bolds the term in "Term: meaning" bullets. */
function bullet(text: string): ReactNode {
  const term = text.match(/^([^:.]{1,40}): (.*)$/);
  if (!term) return linkify(text);
  return (
    <>
      <strong className="font-semibold text-slate-900 dark:text-white">{term[1]}:</strong>{" "}
      {linkify(term[2])}
    </>
  );
}

function renderBlock(block: string, key: number): ReactNode {
  if (block.startsWith("## ")) {
    const text = block.slice(3);
    return (
      <h2 key={key} id={slug(text)} className="scroll-mt-24 md:scroll-mt-32 text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white pt-8">
        {text}
      </h2>
    );
  }
  if (block.startsWith("### ")) {
    return (
      <h3 key={key} className="text-lg font-semibold text-slate-900 dark:text-white pt-3">
        {block.slice(4)}
      </h3>
    );
  }
  if (block.startsWith("- ")) {
    return (
      <ul key={key} className="list-disc pl-5 space-y-2 marker:text-blue-500">
        {block.split("\n").map((line) => (
          <li key={line}>{bullet(line.slice(2))}</li>
        ))}
      </ul>
    );
  }
  if (/^\d+\. /.test(block)) {
    return (
      <ol key={key} className="list-decimal pl-5 space-y-2 marker:text-slate-400">
        {block.split("\n").map((line) => (
          <li key={line}>{linkify(line.replace(/^\d+\. /, ""))}</li>
        ))}
      </ol>
    );
  }
  return <p key={key}>{linkify(block)}</p>;
}

export default function LegalDocument({ title, effectiveDate, content }: LegalDocumentProps) {
  const blocks = content.trim().split(/\n{2,}/);
  const headings = blocks.filter((b) => b.startsWith("## ")).map((b) => b.slice(3));

  return (
    <>
      <Navbar linkPrefix="/" />
      <main className="pt-32 md:pt-44 pb-20 md:pb-28 px-4 sm:px-6">
        <article className="max-w-3xl mx-auto">
          <header className="text-center">
            <p className="eyebrow">
              <i className="fas fa-scale-balanced"></i> Legal
            </p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              {title}
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 mt-5">
              EternityCRM – AI-Powered Customer Relationship Management Platform
            </p>
            <p className="text-sm text-slate-400 dark:text-slate-500 mt-3">
              Effective Date: {effectiveDate}
            </p>
          </header>

          <nav aria-label="Contents" className="card p-6 md:p-8 mt-10">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">Contents</p>
            <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {headings.map((heading) => (
                <li key={heading}>
                  <a href={`#${slug(heading)}`} className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition">
                    {heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-4 space-y-4 leading-relaxed text-slate-600 dark:text-slate-300">
            {blocks.map(renderBlock)}
          </div>
        </article>
      </main>
      <Footer linkPrefix="/" />
    </>
  );
}
