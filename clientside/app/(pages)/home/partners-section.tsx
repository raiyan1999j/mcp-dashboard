"use client";

import { Cake, Champagne, Flower, Heart } from "@phosphor-icons/react";
import SectionHeading from "./section-heading";

const partners = [
  { title: "Invitations", kind: "Paper & print", src: "photo-1513201099705-a9746e1e201f" },
  { title: "Wedding Cake", kind: "Sweet moments", src: "photo-1535254973040-607b474cb50d" },
  { title: "Wedding Dress", kind: "The little details", src: "photo-1594552072238-b8a33785b261" },
  { title: "Champagne", kind: "A toast to love", src: "photo-1510812431401-41d2bd2722f3" },
];

export default function PartnersSection() {
  return (
    <>
      <div className="flex justify-center gap-[clamp(24px,7vw,90px)] border-b border-[var(--line)] px-5 py-[42px] text-[#d0aa94] max-[700px]:gap-[25px]" aria-label="Wedding celebrations">
        <span><Flower size={25} /></span><span><Heart size={25} /></span><span><Heart size={25} /></span><span><Champagne size={25} /></span><span><Cake size={25} /></span>
      </div>
      <section className="px-[6vw] py-[94px] text-center max-[700px]:py-[68px]">
        <SectionHeading eyebrow="The little things that make a day" title="Our Partners" />
        <div className="mx-auto mt-[35px] grid max-w-[920px] grid-cols-4 gap-5 max-[700px]:grid-cols-2 max-[700px]:gap-x-[14px] max-[700px]:gap-y-[25px]">
          {partners.map((partner) => (
            <article key={partner.title}>
              <img className="aspect-[.85] w-full object-cover" src={`https://images.unsplash.com/${partner.src}?auto=format&fit=crop&w=600&q=85`} alt={partner.title} loading="lazy" />
              <h3 className="mt-3 mb-1 font-[family-name:var(--font-display)] text-[15px] font-medium uppercase">{partner.title}</h3><p className="text-[8px] uppercase tracking-[.15em] text-[var(--muted)]">{partner.kind}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}