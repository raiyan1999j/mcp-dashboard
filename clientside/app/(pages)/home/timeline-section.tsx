"use client";

import { Bird, Flower, Heart } from "@phosphor-icons/react";
import SectionHeading from "../section-heading";

const milestones = [
  { title: "First Meeting", date: "A beautiful beginning", copy: "A chance encounter that turned an ordinary day into the start of our favorite story.", icon: <Bird size={27} /> },
  { title: "Our First Kiss", date: "A little closer", copy: "One unforgettable moment, and suddenly the world felt a little more magical.", icon: <Heart size={27} /> },
  { title: "Love Story", date: "Growing together", copy: "Through every adventure, we found home in each other and made a thousand memories.", icon: <Heart size={27} /> },
  { title: "Engagement", date: "Forever starts here", copy: "A promise for all the days to come. And now, we cannot wait to celebrate with you.", icon: <Flower size={27} /> },
];

export default function TimelineSection() {
  return (
    <section className="section section--sage" id="timeline">
      <SectionHeading eyebrow="The chapters that brought us here" title="Love Story Timeline" />
      <div className="timeline">
        {milestones.map((item) => (
          <article className="timeline-item" key={item.title}>
            <div className="timeline-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <span className="eyebrow">{item.date}</span>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}