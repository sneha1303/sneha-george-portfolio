import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";

export const metadata = {
  title: "Selected Work",
  description: "Selected software development experience across SaaS platforms, design systems, SSO and business applications."
};

export default function WorkPage() {
  return <main className="page-main">
    <section className="page-hero wrap"><span className="eyebrow">WORK / SELECTED EXPERIENCE</span><h1>Thoughtful work.<br/><em>Practical outcomes.</em></h1><p className="intro">A selection of representative projects from my professional experience. Client and product details are intentionally kept high-level.</p></section>
    <section className="section wrap"><div className="project-list project-list-large">{projects.map(p=><article className="project-row project-row-large" key={p.id}><span>{p.id}</span><div><span className="eyebrow">{p.category}</span><h2>{p.title}</h2><p className="project-subtitle">{p.subtitle}</p><p>{p.description}</p><div className="project-tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div><ArrowUpRight/></article>)}</div></section>
    <section className="cta-band"><div className="wrap cta-inner"><div><span className="eyebrow">HAVE A SIMILAR CHALLENGE?</span><h2>Let’s talk<br/><em>about your idea.</em></h2></div><Link href="/contact" className="button button-primary">Contact me <ArrowUpRight size={17}/></Link></div></section>
  </main>;
}
