"use client";

import { Bird, Flower, Heart } from "@phosphor-icons/react";
import SectionHeading from "./section-heading";

const milestones = [
  { title: "First Meeting", date: "A beautiful beginning", copy: "A chance encounter that turned an ordinary day into the start of our favorite story.", icon: <Bird size={27} /> },
  { title: "Our First Kiss", date: "A little closer", copy: "One unforgettable moment, and suddenly the world felt a little more magical.", icon: <Heart size={27} /> },
  { title: "Love Story", date: "Growing together", copy: "Through every adventure, we found home in each other and made a thousand memories.", icon: <Heart size={27} /> },
  { title: "Engagement", date: "Forever starts here", copy: "A promise for all the days to come. And now, we cannot wait to celebrate with you.", icon: <Flower size={27} /> },
];

export default function TimelineSection() {
  return (
    <section className="bg-[#f7f6f1] px-[6vw] py-[94px] text-center max-[700px]:py-[68px]" id="timeline">
      <SectionHeading eyebrow="The chapters that brought us here" title="Love Story Timeline" />
      <div className="mx-auto mt-12 grid max-w-[950px] grid-cols-4 gap-[26px] max-[700px]:grid-cols-2 max-[700px]:gap-x-[18px] max-[700px]:gap-y-[30px]">
        {milestones.map((item) => (
          <article key={item.title}>
            <div className="mx-auto mb-[18px] grid h-[66px] w-[66px] place-items-center rounded-full border border-[var(--line)] text-[var(--terracotta)]">{item.icon}</div>
            <h3 className="mb-2 font-[family-name:var(--font-display)] text-[17px] font-medium uppercase">{item.title}</h3>
            <span className="text-[8px] uppercase tracking-[.25em] text-[var(--terracotta)]">{item.date}</span>
            <p className="text-[9px] leading-[1.9] text-[var(--muted)]">{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}