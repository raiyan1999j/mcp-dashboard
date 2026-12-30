"use client";

import { Cake, Champagne, Flower, Heart } from "@phosphor-icons/react";
import SectionHeading from "../section-heading";

const partners = [
  { title: "Invitations", kind: "Paper & print", src: "photo-1513201099705-a9746e1e201f" },
  { title: "Wedding Cake", kind: "Sweet moments", src: "photo-1535254973040-607b474cb50d" },
  { title: "Wedding Dress", kind: "The little details", src: "photo-1594552072238-b8a33785b261" },
  { title: "Champagne", kind: "A toast to love", src: "photo-1510812431401-41d2bd2722f3" },
];

export default function PartnersSection() {
  return (
    <>
      <div className="icon-strip" aria-label="Wedding celebrations">
        <span><Flower size={25} /></span><span><Heart size={25} /></span><span><Heart size={25} /></span><span><Champagne size={25} /></span><span><Cake size={25} /></span>
      </div>
      <section className="section">
        <SectionHeading eyebrow="The little things that make a day" title="Our Partners" />
        <div className="partner-grid">
          {partners.map((partner) => (
            <article className="partner-card" key={partner.title}>
              <img src={`https://images.unsplash.com/${partner.src}?auto=format&fit=crop&w=600&q=85`} alt={partner.title} loading="lazy" />
              <h3>{partner.title}</h3><p>{partner.kind}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}