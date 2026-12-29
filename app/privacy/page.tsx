import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import content from "./privacy-content.json";
import "../terms/terms.css";
import "./privacy.css";

type PolicyBlock = { type: string; text?: string; items?: string[]; rows?: string[][] };
const sections: { id: number; title: string; blocks: PolicyBlock[] }[] = content;

export const metadata: Metadata = {
  title: "Privacy Policy | Japa",
  description: "Learn how Japa and Kayefi Studios handle your personal information.",
};

function InlineText({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\[https:\/\/japahq\.xyz\]\(https:\/\/japahq\.xyz\)|https:\/\/japahq\.xyz\/privacy|help@japahq\.xyz|\n)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("[https://")) return <a key={index} href="https://japahq.xyz">https://japahq.xyz</a>;
    if (part === "https://japahq.xyz/privacy") return <a key={index} href="/privacy">{part}</a>;
    if (part === "help@japahq.xyz") return <a key={index} href="mailto:help@japahq.xyz">{part}</a>;
    if (part === "\n") return <br key={index} />;
    return part;
  });
}

function SectionLinks() {
  return <ol>{sections.map(({ id, title }) => (
    <li key={id}><a href={`#section-${id}`}><span>{String(id).padStart(2, "0")}</span>{title}</a></li>
  ))}</ol>;
}

export default function PrivacyPage() {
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
          <h1>Privacy Policy</h1>
          <p>Japa · Kayefi Studios</p>
          <div className="terms-dates">
            <span><strong>Effective date</strong> 20 September 2026</span>
            <span><strong>Last updated</strong> 24 December 2026</span>
          </div>
        </div>
      </div>
      <div className="terms-container terms-layout">
        <aside className="terms-index">
          <nav aria-label="Privacy policy sections"><h2>On this page</h2><SectionLinks /></nav>
          <details className="terms-mobile-index">
            <summary>On this page</summary>
            <nav aria-label="Privacy policy sections"><SectionLinks /></nav>
          </details>
        </aside>
        <article className="terms-content privacy-content">
          {sections.map(({ id, title, blocks }) => (
            <section key={id} id={`section-${id}`}>
              <h2><span>{String(id).padStart(2, "0")}</span>{title}</h2>
              {blocks.map((block, index) => {
                if (block.type === "heading") return <h3 key={index}>{block.text}</h3>;
                if (block.type === "table") return (
                  <div className="privacy-table-wrap" key={index}>
                    <table>
                      <thead><tr>{block.rows?.[0]?.map((cell, i) => <th scope="col" key={i}>{cell}</th>)}</tr></thead>
                      <tbody>{block.rows?.slice(1).map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                );
                if (block.type === "paragraph") return <p key={index}><InlineText text={block.text ?? ""} /></p>;
                const List = block.type === "ordered" ? "ol" : "ul";
                return <List key={index}>{block.items?.map((item, i) => <li key={i}><InlineText text={item} /></li>)}</List>;
              })}
            </section>
          ))}
        </article>
      </div>
      <footer className="terms-footer">
        <div className="terms-container"><span>© Kayefi Studios. All rights reserved.</span><Link href="/terms">Terms and Conditions</Link><Link href="/">Japa home</Link></div>
      </footer>
    </main>
  );
}
