"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";

// Add your image files to public/bannerImg and list their paths here.
const bannerImages = [
  { src: "/bannerImg/banner-1.jpg", alt: "A couple celebrating a new beginning", eyebrow: "A meaningful connection starts here", title: "Find the one who feels like home" },
  { src: "/bannerImg/banner-2.jpg", alt: "A joyful couple walking together", eyebrow: "Your story, your way", title: "Meet someone who shares your values" },
  { src: "/bannerImg/banner-3.jpg", alt: "A couple enjoying a quiet moment", eyebrow: "Made for meaningful beginnings", title: "A beautiful future begins with hello" },
];

export default function Banner() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % bannerImages.length), 6000);
    return () => window.clearInterval(timer);
  }, []);
  const slide = bannerImages[active];
  return (
    <section className="relative mx-auto mt-5 max-w-[1440px] overflow-hidden bg-[#aeb9a5]">
      <div className="relative min-h-[480px] md:min-h-[590px]">
        <img key={slide.src} src={slide.src} alt={slide.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#20251f]/65 via-[#20251f]/25 to-transparent" />
        <div className="relative z-10 flex min-h-[480px] max-w-3xl flex-col justify-center px-8 py-20 text-white md:min-h-[590px] md:px-20">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[.3em]">{slide.eyebrow}</p>
          <h1 className="max-w-2xl font-[family-name:var(--font-display)] text-5xl leading-[1.05] md:text-7xl">{slide.title}</h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/85">Discover compatible people, build genuine connections and take the first step towards a life together.</p>
          <a href="/register" className="mt-9 inline-flex w-fit items-center gap-3 rounded-full bg-[var(--terracotta)] px-7 py-4 text-[9px] font-bold uppercase tracking-[.2em] text-white">Create your profile <ArrowRight size={15} /></a>
        </div>
        <div className="absolute bottom-8 right-6 z-20 flex flex-col items-center gap-3 md:bottom-auto md:right-10 md:top-1/2 md:-translate-y-1/2">
          {bannerImages.map((item, index) => <button key={item.src} aria-label={`Show slide ${index + 1}`} onClick={() => setActive(index)} className={`relative h-10 w-[3px] overflow-hidden rounded-full bg-white/45 transition-all ${active === index ? "h-16 bg-white" : ""}`}><span className={`absolute inset-x-0 bottom-0 bg-[var(--terracotta)] transition-all ${active === index ? "h-full" : "h-0"}`} /></button>)}
          <span className="mt-1 text-[9px] font-semibold tracking-[.18em] text-white">{String(active + 1).padStart(2,"0")} / {String(bannerImages.length).padStart(2,"0")}</span>
        </div>
      </div>
    </section>
  );
}
