"use client";

import { useState } from "react";
import { List, X } from "@phosphor-icons/react";

const links = [
  ["Story", "#story"], ["Date", "#date"], ["Gallery", "#gallery"],
  ["Timeline", "#timeline"], ["Wedding Party", "#party"], ["Location", "#location"],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand-mark" href="#home" aria-label="Simona and Noel home">S & N</a>
      <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
        {open ? <X size={23} /> : <List size={23} />}
      </button>
    </header>
  );
}