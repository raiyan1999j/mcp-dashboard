"use client";

import Gallery from "../gallery";
import SectionHeading from "../section-heading";

export default function GallerySection() {
  return (
    <section className="section" id="gallery">
      <SectionHeading eyebrow="A few of our favourite moments" title="Our Love Gallery">
        <p className="section-intro">Little glimpses of a love that keeps growing. Select a photograph to take a closer look.</p>
      </SectionHeading>
      <Gallery />
    </section>
  );
}