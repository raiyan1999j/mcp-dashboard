"use client";

import Countdown from "./countdown";
import SectionHeading from "./section-heading";

const storyImage = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85";

export default function StorySection() {
  return (
    <section className="px-[6vw] py-[94px] text-center max-[700px]:py-[68px]" id="story">
      <SectionHeading eyebrow="The beginning of forever" title="Our Love Story">
        <p className="mx-auto mt-[15px] mb-[35px] max-w-[520px] text-[10px] leading-[2] tracking-[.09em] text-[var(--muted)]">Two hearts, one beautiful journey. We are so grateful our paths crossed, and even more grateful to share this next chapter with you.</p>
      </SectionHeading>
      <div className="mx-auto mt-[42px] grid max-w-[850px] grid-cols-[1fr_minmax(210px,330px)_1fr] items-center gap-[30px] max-[700px]:grid-cols-2 max-[700px]:gap-5">
        <div className="max-[700px]:row-start-2"><h3 className="mb-2 font-[family-name:var(--font-display)] text-[17px] font-medium tracking-[.08em] uppercase">Simona Vella</h3><p className="text-[9px] leading-[1.9] text-[var(--muted)]">The one who makes every ordinary day feel extraordinary.</p><span className="text-[8px] uppercase tracking-[.25em] text-[var(--terracotta)]">The bride</span></div>
        <img className="aspect-square w-full rounded-full border-[7px] border-white object-cover shadow-[0_8px_30px_#39352b12] max-[700px]:col-span-2 max-[700px]:row-start-1 max-[700px]:mx-auto max-[700px]:w-[min(65vw,260px)]" src={storyImage} alt="A tender wedding portrait of a couple" loading="lazy" />
        <div className="max-[700px]:row-start-2"><h3 className="mb-2 font-[family-name:var(--font-display)] text-[17px] font-medium tracking-[.08em] uppercase">Noel Cooper</h3><p className="text-[9px] leading-[1.9] text-[var(--muted)]">Her favorite adventure, biggest supporter and forever person.</p><span className="text-[8px] uppercase tracking-[.25em] text-[var(--terracotta)]">The groom</span></div>
      </div>
      <Countdown />
    </section>
  );
}