import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import sections from "./terms-content.json";
import "./terms.css";

export const metadata: Metadata = {
  title: "Terms and Conditions | Japa",
  description: "Read the terms governing your use of Japa, operated by Kayefi Studios.",
};

function InlineText({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\[https:\/\/japahq\.xyz\]\(https:\/\/japahq\.xyz\)|help@japahq\.xyz)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("[https://")) return <a key={index} href="https://japahq.xyz">https://japahq.xyz</a>;
    if (part === "help@japahq.xyz") return <a key={index} href="mailto:help@japahq.xyz">{part}</a>;
    return part;
  });
}

function SectionLinks() {
  return <ol>{sections.map(({ id, title }) => (
    <li key={id}><a href={`#section-${id}`}><span>{String(id).padStart(2, "0")}</span>{title}</a></li>
  ))}</ol>;
}

export default function TermsPage() {
  return (
    <main className="terms-page">
      <header className="terms-header">
        <div className="terms-header-inner">
          <Link href="/" className="brand" aria-label="Japa home">
            <span className="brand-symbol">J</span><span className="brand-name">japa<span className="brand-period">.</span></span>
          </Link>
          <Link href="/" className="terms-back"><ArrowLeft size={16} /> Back to home</Link>
        </div>
      </header>
      <div className="terms-hero">
        <div className="terms-container">
          <div className="eyebrow"><span className="eyebrow-dot" /> Legal</div>
          <h1>Terms and Conditions</h1>
          <p>Japa · Kayefi Studios</p>
          <div className="terms-dates">
            <span><strong>Effective date</strong> 20 September 2026</span>
            <span><strong>Last updated</strong> 24 December 2026</span>
          </div>
        </div>
      </div>
      <div className="terms-container terms-layout">
        <aside className="terms-index">
          <nav aria-label="Terms sections">
            <h2>On this page</h2>
            <SectionLinks />
          </nav>
          <details className="terms-mobile-index">
            <summary>On this page</summary>
            <nav aria-label="Terms sections"><SectionLinks /></nav>
          </details>
        </aside>
        <article className="terms-content">
          {sections.map(({ id, title, blocks }) => (
            <section key={id} id={`section-${id}`}>
              <h2><span>{String(id).padStart(2, "0")}</span>{title}</h2>
              {blocks.map((block, index) => {
                if (block.type === "paragraph") {
                  return <p key={index}><InlineText text={block.text ?? ""} /></p>;
                }
                const List = block.type === "ordered" ? "ol" : "ul";
                return <List key={index}>{block.items?.map((item, itemIndex) => (
                  <li key={itemIndex}><InlineText text={item} /></li>
                ))}</List>;
              })}
            </section>
          ))}
        </article>
      </div>
      <footer className="terms-footer">
        <div className="terms-container"><span>© Kayefi Studios. All rights reserved.</span><Link href="/privacy">Privacy Policy</Link><Link href="/">Japa home</Link></div>
      </footer>
    </main>
  );
}
