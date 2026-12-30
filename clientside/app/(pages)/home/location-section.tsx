"use client";

import { CalendarBlank, MapPin } from "@phosphor-icons/react";
import SectionHeading from "./section-heading";

const mapImage = "https://images.unsplash.com/photo-1524666041070-9f8766e9d4b8?auto=format&fit=crop&w=2000&q=80";

export default function LocationSection() {
  return (
    <section id="location">
      <div className="relative h-[260px] overflow-hidden bg-[#e9e8df]">
        <img className="h-full w-full object-cover opacity-[.82] saturate-[.55]" src={mapImage} alt="Aerial view of a countryside landscape" loading="lazy" />
        <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap bg-white px-[22px] py-[15px] font-[family-name:var(--font-display)] text-base shadow-[0_5px_25px_#0002]"><MapPin size={17} /> Villa Tuscany · Italy</div>
      </div>
      <div className="px-[6vw] pt-[55px] pb-[55px] text-center">
        <SectionHeading eyebrow="We saved you a seat" title="Join Us in Tuscany" />
        <p className="mx-auto mt-[15px] mb-[35px] max-w-[520px] text-[10px] leading-[2] tracking-[.09em] text-[var(--muted)]"><CalendarBlank className="inline" size={14} /> Saturday, 19 June 2027 · Ceremony begins at 4:00 PM<br />Villa Tuscany, Tuscany, Italy</p>
        <a className="mt-5 inline-block border border-[var(--line)] px-[25px] py-3 text-[8px] tracking-[.2em] text-[var(--ink)] uppercase transition-colors hover:bg-[var(--ink)] hover:text-white" href="https://maps.google.com/?q=Tuscany+Italy" target="_blank" rel="noreferrer">Explore the location</a>
      </div>
    </section>
  );
}