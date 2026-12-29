import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, MapPin, MoveDownRight, Zap } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import { FUNZY_URL, GAME_URL, SOCIAL_LINKS, WHATSAPP_BETA_URL } from "@/lib/links";
import "./landing-journey.css";

const footerLinks = [["The game", "#the-game"], ["Getting started", "#getting-started"], ["How to play", "#how-to-play"], ["The world", "#the-world"], ["Community", "#community"], ["Terms and conditions", "/terms"], ["Privacy policy", "/privacy"]];

const gameplayMoves = [
  { label: "01 — Dodge", title: "Find your lane.", description: "Move between lanes to avoid incoming traffic and street obstacles.", image: "/play-dodge.png", alt: "Japa skater on an Enugu road approaching a street obstacle" },
  { label: "02 — Jump", title: "Clear the way.", description: "Time your jumps to clear barriers, crates and other hazards.", image: "/play-jump.png", alt: "Japa skater airborne above a red-and-white barrier" },
  { label: "03 — Slide & Dash", title: "React in a flash.", description: "Slide under overhead obstacles and use your dash to accelerate.", image: "/play-duck.png", alt: "Japa skater crouching on a skateboard beneath a street barrier" },
];

function Mark({ light = false }: { light?: boolean }) {
  return <Link href="#top" className={`brand ${light ? "brand-light" : ""}`} aria-label="Japa home"><span className="brand-symbol">J</span><span className="brand-name">japa<span className="brand-period">.</span></span></Link>;
}

function ButtonLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`button-link ${light ? "button-light" : ""}`}>{children}<ArrowRight size={16} strokeWidth={2.2} /></a>;
}

export default function Home() {
  return (
    <main id="top">
      <SiteNav />

      <section className="hero" aria-labelledby="hero-title">
        <Image src="/header-bg.png" alt="Japa skater riding down a colourful Enugu street" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> An African gaming experience</div>
          <h1 id="hero-title">The streets are yours.<br /><span>Own every run.</span></h1>
          <p>Run Enugu’s lively streets, dodge traffic and compete in rooms. Get KAF, Japa’s game currency, through Funzy.</p>
          <div className="hero-actions"><ButtonLink href={GAME_URL} light>Play Japa</ButtonLink><ButtonLink href={FUNZY_URL}>Get KAF on Funzy</ButtonLink></div>
          <Link href="#getting-started" className="text-link hero-guide">See how to get started <ArrowDown size={15} /></Link>
        </div>
        <div className="hero-location"><MapPin size={15} /><span>Enugu <i>·</i> Coal City</span></div>
        <div className="hero-index"><span>01</span><span className="index-line" /><span>THE RUN STARTS HERE</span></div>
        <div className="hero-caption">A new kind of street run.</div>
      </section>

      <section className="intro section-pad" id="the-game">
        <div className="intro-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> Meet Japa</div>
          <h2>Not just another run.<br /><span>A whole street to conquer.</span></h2>
          <p>Japa brings the energy, character and unpredictability of African urban streets into a fast-paced 3D endless runner.</p>
          <p>Navigate busy roads, avoid unexpected obstacles and push your distance further with every run. Use KAF to enter rooms and purchase in-game items.</p>
          <div className="intro-link"><Link href="#how-to-play">Get to know the run <ArrowDownRight size={17} /></Link></div>
        </div>
        <div className="intro-art">
          <Image src="/skateboard-1.png" alt="The Japa skater jumping over a street barrier" fill sizes="(max-width: 800px) 100vw, 52vw" />
          <span className="image-stamp">ENUGU<br />001 / OGUi ROAD</span>
          <span className="art-note"><span>01</span> A city with a rhythm of its own</span>
        </div>
        <div className="intro-proof"><div><strong>Fast-paced</strong><span>Every second counts</span></div><div><strong>African-inspired</strong><span>Rooted in the streets</span></div><div><strong>Skill-driven</strong><span>Your reflexes, your run</span></div></div>
      </section>

      <section className="getting-started section-pad" id="getting-started" aria-labelledby="getting-started-title">
        <div className="section-kicker"><span>GETTING STARTED</span><span>YOUR FIRST RUN</span></div>
        <div className="getting-started-heading">
          <div><div className="eyebrow"><span className="eyebrow-dot" /> KAF and Funzy</div><h2 id="getting-started-title">From account<br /><span>to the streets.</span></h2></div>
          <p>KAF is Japa’s game currency. New accounts start with 0 KAF. Buy KAF on Funzy and your Japa balance updates automatically.</p>
        </div>
        <ol className="start-steps">
          <li><span>01</span><h3>Create your account</h3><p>Open Japa, register or log in, and check your KAF balance.</p></li>
          <li><span>02</span><h3>Get KAF on Funzy</h3><p>New accounts start with 0 KAF. Visit Funzy to purchase KAF.</p><a href={FUNZY_URL} target="_blank" rel="noopener noreferrer">Visit Funzy <ArrowUpRight size={15} /></a></li>
          <li><span>03</span><h3>Return to Japa</h3><p>Your KAF balance updates automatically after your purchase. Use KAF to enter rooms and purchase items.</p><a href={GAME_URL} target="_blank" rel="noopener noreferrer">Open Japa <ArrowUpRight size={15} /></a></li>
        </ol>
      </section>

      <section className="mechanics section-pad" id="how-to-play">
        <div className="section-kicker"><span>01 / THE CONTROLS</span><span>LEARN THE RHYTHM</span></div>
        <div className="mechanics-heading"><h2>Three lanes.<br /><span>Infinite possibilities.</span></h2><p>Read the road. Trust your timing.<br />Find your own way through.</p></div>
        <div className="mechanic-grid">
          {gameplayMoves.map((move, index) => (
            <article className="mechanic-card mechanic-photo-card" key={move.label}>
              <div className="mechanic-top"><span>{move.label}</span>{index === 2 ? <Zap size={17} /> : <ArrowUpRight size={19} />}</div>
              <div className="mechanic-image"><Image src={move.image} alt={move.alt} fill sizes="(max-width: 680px) 86vw, (max-width: 900px) 28vw, 27vw" /></div>
              <h3>{move.title}</h3><p>{move.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="world section-pad" id="the-world">
        <div className="world-top"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Our point of view</div><h2>Rooted in our streets.<br /><span>Built for the world.</span></h2></div><p>From familiar neighbourhood streets to bustling urban corridors, Japa brings recognisable African city life into the game.</p></div>
        <div className="world-photo"><Image src="/stakeboard-2.png" alt="Panoramic Enugu-inspired street with colourful shops, palms and yellow keke" fill sizes="100vw" /><div className="world-photo-overlay" /><span className="world-coordinate">06°26′N&nbsp; 07°30′E&nbsp; / &nbsp;ENUGU, NIGERIA</span><span className="world-photo-title">A city in motion.</span><span className="world-photo-sub">THIS IS WHERE OUR RUN BEGINS</span></div>
        <div className="world-chapters"><article><span>01 / THE STREETS</span><p>Roads, shops, roadside businesses and neighbourhood architecture.</p></article><article><span>02 / THE TRAFFIC</span><p>Cars, keke and the unpredictable movement of city traffic.</p></article><article><span>03 / THE CULTURE</span><p>Familiar colours, details and everyday street experiences.</p></article></div>
      </section>

      <section className="progress section-pad">
        <div className="progress-copy"><div className="eyebrow"><span className="eyebrow-dot" /> One more run</div><h2>Go further.<br />Play smarter.<br /><span>Beat your best.</span></h2><p>Every run is a new challenge. Improve your timing, avoid close calls and push your personal distance record.</p></div>
        <div className="progress-board"><div className="board-head"><span>YOUR RUN, YOUR RULES</span><span>KEEP MOVING <i className="board-dot" /></span></div><div className="board-stat"><div><span>DISTANCE</span><strong>Every metre<small> counts</small></strong></div><ArrowUpRight size={22} /></div><div className="board-divider" /><div className="board-bottom"><div><span>GAME CURRENCY</span><strong><i className="coin">K</i> KAF for rooms and items</strong></div><div><span>NEAR MISSES</span><strong>Risk it. Time it.</strong></div></div><div className="board-foot">No two runs are ever the same <MoveDownRight size={15} /></div></div>
      </section>

      <section className="rewards section-pad" id="rewards"><div className="rewards-inner"><div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Competitive play</div><div className="rewards-row"><div><h2>Enter a room.<br /><span>Make your run count.</span></h2><p>Use KAF to enter rooms and compete for your place on the leaderboard. You can also spend KAF on in-game items.</p></div><div className="coming-card"><span className="coming-pill"><i /> KAF</span><strong>Need game currency?</strong><span>Purchase KAF on Funzy.</span><a href={FUNZY_URL} target="_blank" rel="noopener noreferrer" aria-label="Visit Funzy to get KAF"><ArrowUpRight size={20} /></a></div></div></div></section>

      <section className="manifesto section-pad"><div className="manifesto-image"><Image src="/stakeboard-3.png" alt="Japa skater in a charcoal and orange tracksuit holding a skateboard" fill sizes="(max-width: 800px) 100vw, 46vw" /></div><div className="manifesto-copy"><div className="eyebrow"><span className="eyebrow-dot" /> The Japa experience</div><h2>Compete.<br /><span>Win.</span><br />Repeat.</h2><p>Every street has a challenge. Every run tells a story. Every player has something to prove.</p><p>Japa is where African street culture meets competitive gaming.</p><span className="manifesto-signature">A game by Kayefi Studios</span></div></section>

      <section className="community section-pad" id="community"><div className="community-mark"><Mark light /></div><div className="community-content"><div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> The Japa community</div><h2>The streets are<br /><span>better together.</span></h2><p>Join the beta group, follow Japa’s journey and get updates on what’s coming next.</p><a className="whatsapp-button" href={WHATSAPP_BETA_URL} target="_blank" rel="noopener noreferrer"><span className="whatsapp-mark" aria-hidden="true">WA</span>Join the WhatsApp beta group<ArrowUpRight size={17} /></a><div className="community-socials"><span>Follow Japa</span><a href={SOCIAL_LINKS.x} target="_blank" rel="noopener noreferrer">X <ArrowUpRight size={13} /></a><a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={13} /></a><a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer">TikTok <ArrowUpRight size={13} /></a><a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a></div></div></section>

      <section className="final-cta"><div className="final-graphic" aria-hidden="true" /><div className="final-content"><div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Enugu is calling</div><h2>Your next run<br /><span>starts here.</span></h2><p>Step onto the streets. Test your reflexes.<br />Chase your next record.</p><div className="final-actions"><ButtonLink href={GAME_URL} light>Play Japa</ButtonLink><ButtonLink href={FUNZY_URL}>Get KAF on Funzy</ButtonLink></div></div><span className="final-side-note">COMPETE. WIN. REPEAT.</span></section>

      <footer className="site-footer"><div className="footer-top"><div><Mark /><p>Compete. Win. Repeat.</p></div><div className="footer-studio">An African gaming experience<br /><strong>By Kayefi Studios</strong></div><nav aria-label="Footer navigation">{footerLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav></div><div className="footer-bottom"><span>© Kayefi Studios. All rights reserved.</span><span>Made for the streets. Built for every screen.</span></div></footer>
    </main>
  );
}
