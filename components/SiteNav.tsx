"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import { GAME_URL } from "@/lib/links";

const nav = [["The game", "#the-game"], ["Getting started", "#getting-started"], ["How to play", "#how-to-play"], ["The world", "#the-world"], ["Community", "#community"]];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
    <div className="nav-shell">
      <Link href="#top" className="brand" aria-label="Japa home"><span className="brand-symbol">J</span><span className="brand-name">japa<span className="brand-period">.</span></span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      <a href={GAME_URL} target="_blank" rel="noopener noreferrer" className="button-link nav-play">Play now<ArrowRight size={16} strokeWidth={2.2} /></a>
      <details className="mobile-menu"><summary aria-label="Open navigation"><Menu size={21} /></summary><nav aria-label="Mobile navigation">{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<a className="mobile-play" href={GAME_URL} target="_blank" rel="noopener noreferrer">Play now <ArrowRight size={15} /></a></nav></details>
    </div>
  </header>;
}
