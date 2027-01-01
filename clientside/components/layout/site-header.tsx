"use client";

import Link from "next/link";
import { FacebookLogo, InstagramLogo, TwitterLogo, House, MagnifyingGlass, List, X } from "@phosphor-icons/react";
import { useState } from "react";
import SocialIcon from "./social-icon";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="relative z-30 border-b border-[var(--line)] bg-[var(--ivory)]">
      <div className="mx-auto flex min-h-[86px] max-w-[1440px] items-center justify-between gap-5 px-6 lg:px-12">
        <div className="flex flex-1 items-center">
          <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.2em] text-[var(--ink)] hover:text-[var(--terracotta)]"><House size={17} weight="regular" /> Home</Link>
        </div>
        <Link href="/" aria-label="Home" className="shrink-0 text-center font-[family-name:var(--font-display)] text-[34px] italic leading-none tracking-[-.07em] text-[var(--terracotta)]">Nikkah<span className="not-italic text-[var(--ink)]">.</span></Link>
        <div className="flex flex-1 items-center justify-end gap-3">
          <Link href="/search" className="mr-2 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.2em] text-[var(--ink)] hover:text-[var(--terracotta)]"><MagnifyingGlass size={17} /> Search</Link>
          <div className="hidden items-center gap-2 md:flex">
            <SocialIcon href="https://facebook.com" label="Facebook"><FacebookLogo size={17} /></SocialIcon>
            <SocialIcon href="https://instagram.com" label="Instagram"><InstagramLogo size={17} /></SocialIcon>
            <SocialIcon href="https://twitter.com" label="Twitter"><TwitterLogo size={17} /></SocialIcon>
          </div>
          <Link href="/login" className="hidden rounded-full bg-[var(--terracotta)] px-5 py-3 text-[9px] font-bold uppercase tracking-[.16em] text-white transition hover:bg-[var(--ink)] sm:inline-flex">Login / Register</Link>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} className="ml-1 rounded-full border border-[var(--line)] p-2 md:hidden">{menuOpen ? <X size={19} /> : <List size={19} />}</button>
        </div>
      </div>
      {menuOpen && <div className="flex flex-col gap-4 border-t border-[var(--line)] bg-[var(--ivory)] px-6 py-5 text-[10px] font-semibold uppercase tracking-[.2em] md:hidden"><Link href="/">Home</Link><Link href="/search">Search</Link><Link href="/login">Login / Register</Link><div className="flex gap-2"><SocialIcon href="https://facebook.com" label="Facebook"><FacebookLogo size={17} /></SocialIcon><SocialIcon href="https://instagram.com" label="Instagram"><InstagramLogo size={17} /></SocialIcon><SocialIcon href="https://twitter.com" label="Twitter"><TwitterLogo size={17} /></SocialIcon></div></div>}
    </header>
  );
}
