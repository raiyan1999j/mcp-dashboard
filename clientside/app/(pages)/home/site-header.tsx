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
    <header className="relative z-[5] flex h-[76px] items-center justify-center bg-[var(--ivory)] px-[5vw] max-[700px]:h-[66px] max-[700px]:justify-end">
      <a className="absolute left-1/2 -translate-x-1/2 font-[family-name:var(--font-display)] text-[27px] italic tracking-[-.08em] text-[var(--terracotta)] max-[700px]:left-6 max-[700px]:translate-x-0" href="#home" aria-label="Simona and Noel home">S & N</a>
      <nav className={`flex items-center gap-[clamp(18px,3vw,48px)] text-[9px] tracking-[.18em] text-[#5f5c55] uppercase max-[700px]:absolute max-[700px]:top-[66px] max-[700px]:right-0 max-[700px]:left-0 max-[700px]:flex-col max-[700px]:gap-[18px] max-[700px]:border-t max-[700px]:border-[var(--line)] max-[700px]:bg-[var(--ivory)] max-[700px]:p-5 ${open ? "max-[700px]:flex" : "max-[700px]:hidden"} max-[700px]:items-center`} aria-label="Main navigation">
        {links.map(([label, href]) => <a className="transition-colors hover:text-[var(--terracotta)]" key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <button className="hidden cursor-pointer border-0 bg-transparent text-[var(--ink)] max-[700px]:block" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
        {open ? <X size={23} /> : <List size={23} />}
      </button>
    </header>
  );
}