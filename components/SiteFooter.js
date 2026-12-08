import Link from "next/link";
export default function SiteFooter(){
 return <footer className="site-footer"><div className="wrap footer-main"><Link className="brand" href="/"><span className="monogram">SG</span><span className="brand-text"><strong>SNEHA GEORGE</strong><small>FULL-STACK DEVELOPER</small></span></Link><p>Built with care, curiosity and clean code.</p><Link className="footer-back" href="/contact">LET’S CONNECT ↗</Link></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Sneha George</span><span>KERALA, INDIA · OPEN TO FREELANCE PROJECTS</span></div></footer>
}
