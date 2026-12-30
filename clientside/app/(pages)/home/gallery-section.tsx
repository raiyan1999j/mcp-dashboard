"use client";

import Gallery from "./gallery";
import SectionHeading from "./section-heading";

export default function GallerySection() {
  return (
    <section className="px-[6vw] py-[94px] text-center max-[700px]:py-[68px]" id="gallery">
      <SectionHeading eyebrow="A few of our favourite moments" title="Our Love Gallery">
        <p className="mx-auto mt-[15px] mb-[35px] max-w-[520px] text-[10px] leading-[2] tracking-[.09em] text-[var(--muted)]">Little glimpses of a love that keeps growing. Select a photograph to take a closer look.</p>
      </SectionHeading>
      <Gallery />
    </section>
  );
}