"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const navigation = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Analytics", "analytics"],
  ["Work", "projects"],
  ["Journey", "journey"],
  ["Contact", "contact"],
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="M. Owais Khan, home" onClick={closeMenu}>
        <span className="brand-mark">O<span>.</span></span>
        <span className="brand-text">OWAIS KHAN<span>SOFTWARE · DATA · PRODUCT</span></span>
      </a>
      <nav className={`desktop-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
        {navigation.map(([label, href]) => <a key={href} href={`#${href}`} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15} /></a>
      </nav>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  );
}
