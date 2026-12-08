"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

const links = [
  ["About", "/about"],
  ["Projects", "/work"],
  ["Skills", "/about#skills"],
  ["Experience", "/about#experience"],
  ["Contact", "/contact"],
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  return (
    <header className="site-header">
      <Link className="brand" href="/" onClick={() => setOpen(false)} aria-label="Sneha George home">
        <span className="monogram">SG</span>
        <span className="brand-text"><strong>SNEHA GEORGE</strong><small>FULL STACK ENGINEER</small></span>
      </Link>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <nav className={`nav ${open ? "open" : ""}`} aria-label="Main navigation">
        {links.map(([label, href]) => {
          const active = href === "/about#skills" || href === "/about#experience" ? pathname === "/about" : pathname === href;
          return <Link key={href} href={href} className={active ? "active" : ""} onClick={() => setOpen(false)}>{label}</Link>;
        })}
        <button className="theme-toggle" onClick={() => setLight(!light)} type="button">
          {light ? <Moon size={17} /> : <Sun size={17} />}
          {light ? "Dark mode" : "Light mode"}
        </button>
      </nav>
    </header>
  );
}
