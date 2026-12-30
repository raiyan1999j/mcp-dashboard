"use client";

import Countdown from "../countdown";
import SectionHeading from "../section-heading";

const storyImage = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85";

export default function StorySection() {
  return (
    <section className="section" id="story">
      <SectionHeading eyebrow="The beginning of forever" title="Our Love Story">
        <p className="section-intro">Two hearts, one beautiful journey. We are so grateful our paths crossed, and even more grateful to share this next chapter with you.</p>
      </SectionHeading>
      <div className="story-layout">
        <div className="story-person"><h3>Simona Vella</h3><p>The one who makes every ordinary day feel extraordinary.</p><span className="eyebrow">The bride</span></div>
        <img className="story-photo" src={storyImage} alt="A tender wedding portrait of a couple" loading="lazy" />
        <div className="story-person"><h3>Noel Cooper</h3><p>Her favorite adventure, biggest supporter and forever person.</p><span className="eyebrow">The groom</span></div>
      </div>
      <Countdown />
    </section>
  );
}