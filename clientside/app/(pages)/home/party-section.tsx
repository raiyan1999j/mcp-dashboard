"use client";

import SectionHeading from "../section-heading";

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
    <section className="section" id="party">
      <SectionHeading eyebrow="The people standing by our side" title="Bridesmaids & Groomsmen">
        <p className="section-intro">Our day would not be the same without these wonderful people beside us.</p>
      </SectionHeading>
      <div className="party-grid">
        {weddingParty.map((person) => (
          <article className="party-card" key={person.name}>
            <img src={`https://images.unsplash.com/${person.src}?auto=format&fit=crop&w=400&h=400&q=85`} alt={person.name} loading="lazy" />
            <h3>{person.name}</h3><p>{person.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}