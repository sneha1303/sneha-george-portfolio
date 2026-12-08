import { BriefcaseBusiness, GraduationCap, Code2 } from "lucide-react";
import { roles, technologyGroups } from "@/lib/content";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "About",
  description: "Learn about Sneha George, her software development experience, education and technology stack."
};

export default function AboutPage() {
  return <main className="page-main">
    <section className="page-hero wrap"><span className="eyebrow">ABOUT / THE PERSON BEHIND THE CODE</span><h1>Curiosity, clarity<br/>and <em>good engineering.</em></h1><p className="intro">I’m Sneha George, a software developer with 6 years and 10 months of professional experience building and maintaining web applications, enterprise platforms and desktop solutions.</p></section>
    <section className="section wrap about-layout"><div><span className="eyebrow">MY APPROACH</span><h2>Understand first.<br/><em>Build with intent.</em></h2></div><div className="prose"><p>My experience spans backend engineering, modern frontend development, cloud environments and team collaboration. I enjoy understanding the real problem behind a requirement, shaping a practical solution and seeing it through to delivery.</p><p>Today, I’m focusing on freelance opportunities, from business websites and web applications to feature development and ongoing technical support. I’m also developing my SEO practice, with a focus on technical foundations and on-page optimisation.</p><p>I value clear communication, maintainable code and solutions that make sense for the people who use them.</p></div></section>
    <section id="experience" className="section muted-section"><div className="wrap"><div className="section-top"><span className="eyebrow">CAREER JOURNEY</span><span className="side-note">BUILDING · LEARNING · SHIPPING</span></div><div className="timeline">{roles.map((r,i)=><Reveal key={r.company}><article className="timeline-row"><span className="timeline-index">0{i+1}</span><div className="timeline-detail"><div className="role-heading"><div><h3>{r.role}</h3><span>{r.company}</span></div><time>{r.period}</time></div><ul>{r.points.map(p=><li key={p}>{p}</li>)}</ul></div></article></Reveal>)}</div></div></section>
    <section className="section wrap"><div className="section-top"><span className="eyebrow">EDUCATION</span><span className="side-note">ACADEMIC FOUNDATION</span></div><div className="education-grid"><article><GraduationCap/><span>2018</span><h3>Master of Computer Applications</h3><p>Maharaja Institute of Technology</p></article><article><GraduationCap/><span>2015</span><h3>B.Sc. Physics with Computer Applications</h3><p>Alphonsa College</p></article></div></section>
    <section id="skills" className="section wrap"><div className="section-top"><span className="eyebrow">TECHNOLOGY STACK</span><span className="side-note">TOOLS I WORK WITH AND CONTINUE TO EXPLORE</span></div><div className="technology-groups">{technologyGroups.map(g=><article className="technology-group" key={g.title}><h3>{g.title}</h3><div className="tech-cloud">{g.items.map(t=><span key={t}>{t}</span>)}</div></article>)}</div><p className="small-note">The stack reflects a mix of hands-on project experience and tools currently being explored. Specific use varies by project.</p></section>
  </main>;
}
