import Link from "next/link";
import { ArrowUpRight, PanelsTopLeft, Code2, Wrench, Search } from "lucide-react";
import { services } from "@/lib/content";

export const metadata = {
  title: "Services",
  description: "Website development, full-stack web applications, application maintenance and SEO foundations by Sneha George."
};

const icons = [PanelsTopLeft, Code2, Wrench, Search];

export default function ServicesPage() {
  return <main className="page-main">
    <section className="page-hero wrap"><span className="eyebrow">SERVICES / HOW I CAN HELP</span><h1>Digital solutions<br/>built around <em>your goals.</em></h1><p className="intro">Whether you’re starting from scratch or improving an existing product, I can help turn your requirements into a useful, reliable digital experience.</p></section>
    <section className="section wrap"><div className="service-detail-list">{services.map((s,i)=>{const Icon=icons[i];return <article className="service-detail" key={s.title}><div className="service-detail-icon"><Icon/></div><div><span className="eyebrow">0{i+1} / SERVICE</span><h2>{s.title}</h2><p>{s.description}</p><ul>{s.deliverables.map(d=><li key={d}>{d}</li>)}</ul></div><span className="service-detail-arrow"><ArrowUpRight/></span></article>})}</div></section>
    <section className="cta-band"><div className="wrap cta-inner"><div><span className="eyebrow">NOT SURE WHERE TO START?</span><h2>Tell me what<br/><em>you have in mind.</em></h2></div><Link href="/contact" className="button button-primary">Discuss your project <ArrowUpRight size={17}/></Link></div></section>
  </main>;
}
