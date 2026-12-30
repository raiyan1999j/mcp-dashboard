"use client";

const rsvpImage = "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2200&q=85";

export default function RsvpSection() {
  return (
    <section className="relative grid h-[clamp(230px,34vw,420px)] place-items-center overflow-hidden" id="rsvp">
      <img className="absolute inset-0 h-full w-full object-cover" src={rsvpImage} alt="A peaceful landscape at golden hour" loading="lazy" />
      <div className="absolute inset-0 bg-[#171a19a6]" />
      <div className="relative z-10 text-center text-white">
        <p className="text-[9px] uppercase tracking-[.3em]">Our day would not be the same without you</p>
        <h2 className="my-0 font-[family-name:var(--font-display)] text-[clamp(27px,4vw,48px)] uppercase tracking-[.06em]">We Can't Wait to See You</h2>
        <a className="mt-5 inline-block border border-white/70 px-[25px] py-3 text-[8px] tracking-[.2em] uppercase transition-colors hover:bg-white hover:text-[var(--ink)]" href="mailto:hello@example.com?subject=Wedding%20RSVP">Kindly RSVP</a>
      </div>
    </section>
  );
}