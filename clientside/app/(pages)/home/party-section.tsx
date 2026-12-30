"use client";

import SectionHeading from "./section-heading";

const weddingParty = [
  { name: "Anna Smith", role: "Maid of Honour", src: "photo-1534528741775-53994a69daeb" },
  { name: "Mia White", role: "Bridesmaid", src: "photo-1524504388940-b1c1722653e1" },
  { name: "Sophie Miller", role: "Bridesmaid", src: "photo-1508214751196-bcfd4ca60f91" },
  { name: "Daniel Brown", role: "Best Man", src: "photo-1500648767791-00dcc994a43e" },
  { name: "Oliver James", role: "Groomsman", src: "photo-1506794778202-cad84cf45f1d" },
  { name: "Ethan Wilson", role: "Groomsman", src: "photo-1519085360753-af0119f7cbe7" },
];

export default function PartySection() {
  return (
    <section className="px-[6vw] py-[94px] text-center max-[700px]:py-[68px]" id="party">
      <SectionHeading eyebrow="The people standing by our side" title="Bridesmaids & Groomsmen">
        <p className="mx-auto mt-[15px] mb-[35px] max-w-[520px] text-[10px] leading-[2] tracking-[.09em] text-[var(--muted)]">Our day would not be the same without these wonderful people beside us.</p>
      </SectionHeading>
      <div className="mx-auto mt-[42px] grid max-w-[850px] grid-cols-3 gap-x-[50px] gap-y-[38px] max-[700px]:grid-cols-2 max-[700px]:gap-x-[18px] max-[700px]:gap-y-7">
        {weddingParty.map((person) => (
          <article key={person.name}>
            <img className="mx-auto mb-[14px] h-[116px] w-[116px] rounded-full object-cover max-[700px]:h-[100px] max-[700px]:w-[100px]" src={`https://images.unsplash.com/${person.src}?auto=format&fit=crop&w=400&h=400&q=85`} alt={person.name} loading="lazy" />
            <h3 className="mb-2 font-[family-name:var(--font-display)] text-[15px] font-medium uppercase tracking-[.08em]">{person.name}</h3><p className="text-[8px] uppercase tracking-[.16em] text-[var(--terracotta)]">{person.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}