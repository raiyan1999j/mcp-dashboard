"use client";

const heroImage = "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=2200&q=90";

export default function HeroSection() {
  return (
    <section className="relative mx-[3%] grid h-[min(33vw,510px)] min-h-[330px] place-items-center overflow-hidden bg-[#8d9580] max-[700px]:mx-0 max-[700px]:h-[65vh] max-[700px]:min-h-[350px] max-[700px]:max-h-[520px]" id="home">
      <img className="absolute inset-0 h-full w-full object-cover" src={heroImage} alt="Romantic wedding portrait in a garden" fetchPriority="high" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(28,35,28,.27),rgba(28,35,28,.08),rgba(28,35,28,.25))]" />
      <div className="relative z-10 p-6 text-center text-white">
        <p className="mb-[13px] text-[9px] uppercase tracking-[.32em]">Together with our families</p>
        <h1 className="m-0 font-[family-name:var(--font-display)] text-[clamp(38px,6vw,82px)] leading-[.95] tracking-[.025em] [text-shadow:0_1px_15px_#0002]">Simona <i>&</i> Noel</h1>
        <p className="mt-[22px] text-[9px] uppercase tracking-[.32em]">19 June 2027 · Tuscany, Italy</p>
      </div>
    </section>
  );
}