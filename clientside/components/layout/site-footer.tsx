"use client";

import Link from "next/link";
import { Heart } from "@phosphor-icons/react";

export default function SiteFooter() {
  return (
    <footer className="mt-20 bg-[#292824] px-6 py-14 text-[#fcfbf8]">
      <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div><Link href="/" className="font-[family-name:var(--font-display)] text-4xl italic text-[#d99a7b]">Nikkah.</Link><p className="mt-4 max-w-sm text-xs leading-7 text-white/65">A thoughtful space to meet someone who shares your values, hopes and vision for a beautiful future.</p></div>
        <div><p className="mb-4 text-[9px] font-bold uppercase tracking-[.25em] text-[#d99a7b]">Explore</p><div className="flex flex-col gap-3 text-xs text-white/75"><Link href="/">Home</Link><Link href="/search">Find a partner</Link><Link href="/register">Create your profile</Link></div></div>
        <div><p className="mb-4 text-[9px] font-bold uppercase tracking-[.25em] text-[#d99a7b]">Get started</p><p className="text-xs leading-7 text-white/65">Your next chapter begins with a meaningful introduction.</p><Link href="/register" className="mt-4 inline-flex rounded-full bg-[#c98262] px-5 py-3 text-[9px] font-bold uppercase tracking-[.18em] text-white">Register today</Link></div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1200px] items-center justify-between border-t border-white/15 pt-5 text-[9px] tracking-[.12em] text-white/45"><span>© {new Date().getFullYear()} Nikkah. All rights reserved.</span><span className="inline-flex items-center gap-1">Made with <Heart size={12} weight="fill" /> and care</span></div>
    </footer>
  );
}
