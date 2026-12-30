"use client";

export default function SiteFooter() {
  return (
    <footer className="bg-[#f4f2ec] px-[7vw] pt-[55px] pb-[30px] text-center">
      <div className="font-[family-name:var(--font-display)] text-[35px] italic text-[var(--terracotta)]">S & N</div>
      <p className="text-[8px] uppercase tracking-[.25em] text-[var(--terracotta)]">With love, Simona & Noel</p>
      <div className="my-[22px] flex flex-wrap justify-center gap-[25px] text-[8px] tracking-[.18em] uppercase">
        <a href="#story">Our Story</a><a href="#gallery">Gallery</a><a href="#party">Wedding Party</a><a href="#location">Location</a><a href="#rsvp">RSVP</a>
      </div>
      <p className="text-[8px] tracking-[.14em] text-[var(--muted)]">MADE WITH LOVE · 19 JUNE 2027</p>
    </footer>
  );
}