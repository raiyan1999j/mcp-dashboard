"use client";

const heroImage = "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=2200&q=90";

export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <img src={heroImage} alt="Romantic wedding portrait in a garden" fetchPriority="high" />
      <div className="hero-copy">
        <p className="hero-kicker">Together with our families</p>
        <h1>Simona <i>&</i> Noel</h1>
        <p className="hero-date">19 June 2027 · Tuscany, Italy</p>
      </div>
    </section>
  );
}