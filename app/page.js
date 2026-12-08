import Link from "next/link";
import { ArrowUpRight, ArrowRight, Code2, PanelsTopLeft, Search, Wrench } from "lucide-react";
import Image from "next/image";
import { services, projects, technologyGroups } from "@/lib/content";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Home",
  description: "Explore website development, full-stack engineering and digital services by Sneha George."
};

export default function HomePage() {
  return <>
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="status"><span /> AVAILABLE FOR FREELANCE PROJECTS & COLLABORATIONS</div>
          {/* <p className="eyebrow">WEB DEVELOPMENT · FULL-STACK ENGINEERING</p> */}
          <h1>Building websites<br />with <em>purpose</em> &<br /><span className="outline-word">technology.</span></h1>
          <p className="intro">Hi, I’m Sneha. I build responsive websites and dependable web applications, bringing together thoughtful design, strong engineering and SEO-friendly foundations.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/services">Explore services <ArrowUpRight size={17}/></Link>
            <Link className="text-link" href="/contact">Start a conversation <ArrowRight size={16}/></Link>
          </div>
          <div className="hero-tech"><span/> NEXT.JS <i/> REACT <i/> .NET <i/> SEO FOUNDATIONS</div>
        </div>
        <div className="hero-art hero-portrait">
          <div className="portrait-frame">
            <Image src="/images/sneha.jpeg" alt="Sneha George, full-stack software engineer" fill priority sizes="(max-width: 850px) 90vw, 42vw" className="portrait-image" />
          </div>
          {/* <div className="portrait-note"><span className="portrait-note-icon">{`{ }`}</span><span><small>MY APPROACH</small><strong>Clarity in every layer.</strong></span></div> */}
          <span className="portrait-side-label">SCROLL TO EXPLORE</span>
        </div>
      </section>
      <section className="ticker"><div className="wrap ticker-inner"><span>ENGINEERING WITH INTENT</span><p>Thoughtful code. Clear communication. Useful digital experiences.</p><span className="ticker-star">✳</span></div></section>

      <section className="section wrap">
        <div className="section-top"><span className="eyebrow">01 / WHAT I DO</span><span className="side-note">PRACTICAL DIGITAL SUPPORT FROM IDEA TO LAUNCH</span></div>
        <div className="split-heading"><h2>Good work starts<br/>with <em>understanding.</em></h2><p>I work with businesses and individuals to create, improve and maintain digital products that are clear, useful and built to grow.</p></div>
        <div className="service-grid">
          {services.slice(0,3).map((s,i)=><Reveal key={s.title}><article className="service-tile"><span className="tile-number">0{i+1}</span><div className="tile-icon">{i===0?<PanelsTopLeft/>:i===1?<Code2/>:<Wrench/>}</div><h3>{s.title}</h3><p>{s.short}</p><Link href="/services" className="arrow-link">View service <ArrowUpRight size={16}/></Link></article></Reveal>)}
        </div>
      </section>

      <section className="section projects-band">
        <div className="wrap">
          <div className="section-top"><span className="eyebrow">02 / SELECTED EXPERIENCE</span><span className="side-note">REPRESENTATIVE WORK · CLIENT DETAILS KEPT HIGH-LEVEL</span></div>
          <div className="split-heading"><h2>Experience behind<br/><em>the solutions.</em></h2><p>Work across enterprise SaaS, authentication platforms, design systems and business applications.</p></div>
          <div className="project-list">{projects.slice(0,3).map(p=><article className="project-row" key={p.id}><span>{p.id}</span><div><h3>{p.title}</h3><p>{p.subtitle}</p></div><ArrowUpRight/></article>)}</div>
          <Link href="/work" className="text-link">View selected work <ArrowRight size={16}/></Link>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-top"><span className="eyebrow">03 / TECHNOLOGY</span><span className="side-note">A TOOLKIT THAT KEEPS EVOLVING</span></div>
        <div className="split-heading"><h2>Tools for thoughtful<br/><em>digital work.</em></h2><p>Combining modern web technologies with a strong foundation in full-stack software engineering.</p></div>
        <div className="tech-cloud">{technologyGroups.flatMap(g=>g.items).slice(0,18).map(t=><span key={t}>{t}</span>)}</div>
        <Link href="/about" className="text-link">More about my approach <ArrowRight size={16}/></Link>
      </section>

      <section className="cta-band"><div className="wrap cta-inner"><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let’s build<br/><em>something good.</em></h2></div><Link href="/contact" className="button button-primary">Get in touch <ArrowUpRight size={17}/></Link></div></section>
    </main>
  </>;
}
