"use client";

import { ArrowUpRight } from "@phosphor-icons/react";

const profiles = [
  ["Ayesha Rahman", "26", "Islam", "Doctor", "photo-1551836022-d5d88e9218df"],
  ["Nusrat Jahan", "24", "Islam", "Architect", "photo-1534528741775-53994a69daeb"],
  ["Mariam Ahmed", "27", "Islam", "Lecturer", "photo-1524504388940-b1c1722653e1"],
  ["Farhan Karim", "29", "Islam", "Software Engineer", "photo-1500648767791-00dcc994a43e"],
  ["Sadia Islam", "25", "Islam", "Banker", "photo-1544005313-94ddf0286df2"],
  ["Rafi Hasan", "30", "Islam", "Entrepreneur", "photo-1506794778202-cad84cf45f1d"],
  ["Maliha Chowdhury", "28", "Islam", "Designer", "photo-1531123897727-8f129e1688ce"],
  ["Tanim Hossain", "31", "Islam", "Civil Engineer", "photo-1507003211169-0a1dd7228f2d"],
  ["Jannatul Ferdous", "23", "Islam", "Medical Student", "photo-1517841905240-472988babdf9"],
  ["Nabil Mahmud", "28", "Islam", "Business Analyst", "photo-1504257432389-52343af06ae3"],
  ["Samia Noor", "26", "Islam", "Researcher", "photo-1529139574466-a303027c1d8b"],
  ["Adnan Kabir", "32", "Islam", "Accountant", "photo-1507003211169-0a1dd7228f2d"],
];

export default function ProfileHighlights() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-10">
      <div className="mb-10 text-center"><p className="text-[9px] font-bold uppercase tracking-[.3em] text-[var(--terracotta)]">A few introductions</p><h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] md:text-5xl">Members you may like</h2><p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-[var(--muted)]">Get to know people who are ready to build a meaningful relationship.</p></div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{profiles.map(([name,age,religion,occupation,image],i) => <article key={name} className="group overflow-hidden border border-[var(--line)] bg-white transition-shadow hover:shadow-xl hover:shadow-[#292824]/10"><div className="relative aspect-[4/4.2] overflow-hidden bg-[var(--sage-pale)]"><img src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=700&q=85`} alt={name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /><span className="absolute left-3 top-3 bg-[var(--ivory)] px-3 py-2 text-[8px] font-bold uppercase tracking-[.15em] text-[var(--ink)]">Profile {String(i+1).padStart(3,"0")}</span></div><div className="p-5"><h3 className="font-[family-name:var(--font-display)] text-2xl">{name}</h3><p className="mt-2 text-[10px] tracking-wide text-[var(--muted)]">{age} years · {religion}</p><p className="mt-1 text-[10px] tracking-wide text-[var(--muted)]">{occupation}</p><a href="/search" className="mt-5 inline-flex items-center gap-2 border-b border-[var(--terracotta)] pb-1 text-[9px] font-bold uppercase tracking-[.18em] text-[var(--terracotta)]">View details <ArrowUpRight size={14} /></a></div></article>)}</div>
      <div className="mt-12 text-center"><a href="/register" className="inline-flex rounded-full bg-[var(--terracotta)] px-10 py-4 text-[9px] font-bold uppercase tracking-[.2em] text-white transition hover:bg-[var(--ink)]">Register</a></div>
    </section>
  );
}
