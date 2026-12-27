import { Flower, Heart, Rings, Champagne, Cake, MapPin, CalendarBlank, Bird } from "@phosphor-icons/react";
import SiteHeader from "@/components/SiteHeader";
import Countdown from "@/components/Countdown";
import Gallery from "@/components/Gallery";

const image = {
  hero: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=2200&q=90",
  story: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
  date: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=2200&q=85",
  banner: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=2200&q=85",
  rsvp: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2200&q=85",
};

const milestones = [
  { title: "First Meeting", date: "A beautiful beginning", copy: "A chance encounter that turned an ordinary day into the start of our favorite story.", icon: <Bird size={27} /> },
  { title: "Our First Kiss", date: "A little closer", copy: "One unforgettable moment, and suddenly the world felt a little more magical.", icon: <Heart size={27} /> },
  { title: "Love Story", date: "Growing together", copy: "Through every adventure, we found home in each other and made a thousand memories.", icon: <Rings size={27} /> },
  { title: "Engagement", date: "Forever starts here", copy: "A promise for all the days to come. And now, we cannot wait to celebrate with you.", icon: <Flower size={27} /> },
];

const weddingParty = [
  { name: "Anna Smith", role: "Maid of Honour", src: "photo-1534528741775-53994a69daeb" },
  { name: "Mia White", role: "Bridesmaid", src: "photo-1524504388940-b1c1722653e1" },
  { name: "Sophie Miller", role: "Bridesmaid", src: "photo-1508214751196-bcfd4ca60f91" },
  { name: "Daniel Brown", role: "Best Man", src: "photo-1500648767791-00dcc994a43e" },
  { name: "Oliver James", role: "Groomsman", src: "photo-1506794778202-cad84cf45f1d" },
  { name: "Ethan Wilson", role: "Groomsman", src: "photo-1519085360753-af0119f7cbe7" },
];

const partners = [
  { title: "Invitations", kind: "Paper & print", src: "photo-1513201099705-a9746e1e201f" },
  { title: "Wedding Cake", kind: "Sweet moments", src: "photo-1535254973040-607b474cb50d" },
  { title: "Wedding Dress", kind: "The little details", src: "photo-1594552072238-b8a33785b261" },
  { title: "Champagne", kind: "A toast to love", src: "photo-1510812431401-41d2bd2722f3" },
];

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return <div><div className="ornament" aria-hidden="true">❧</div><p className="eyebrow">{eyebrow}</p><h2 className="section-heading">{title}</h2>{children}</div>;
}

export default function Home() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <section className="hero" id="home">
        <img src={image.hero} alt="Romantic wedding portrait in a garden" fetchPriority="high" />
        <div className="hero-copy">
          <p className="hero-kicker">Together with our families</p>
          <h1>Simona <i>&</i> Noel</h1>
          <p className="hero-date">19 June 2027 · Tuscany, Italy</p>
        </div>
      </section>

      <section className="section" id="story">
        <SectionHeading eyebrow="The beginning of forever" title="Our Love Story">
          <p className="section-intro">Two hearts, one beautiful journey. We are so grateful our paths crossed, and even more grateful to share this next chapter with you.</p>
        </SectionHeading>
        <div className="story-layout">
          <div className="story-person"><h3>Simona Vella</h3><p>The one who makes every ordinary day feel extraordinary.</p><span className="eyebrow">The bride</span></div>
          <img className="story-photo" src={image.story} alt="A tender wedding portrait of a couple" loading="lazy" />
          <div className="story-person"><h3>Noel Cooper</h3><p>Her favorite adventure, biggest supporter and forever person.</p><span className="eyebrow">The groom</span></div>
        </div>
        <Countdown />
      </section>

      <section className="photo-banner" id="date">
        <img src={image.date} alt="Romantic wedding bouquet and botanical details" loading="lazy" />
        <div className="banner-copy"><p>Mark your calendar</p><h2>Save the Date</h2><p>Saturday · 19 June 2027</p></div>
      </section>

      <section className="section" id="gallery">
        <SectionHeading eyebrow="A few of our favourite moments" title="Our Love Gallery">
          <p className="section-intro">Little glimpses of a love that keeps growing. Select a photograph to take a closer look.</p>
        </SectionHeading>
        <Gallery />
      </section>

      <section className="section" id="timeline" style={{ background: "#f7f6f1" }}>
        <SectionHeading eyebrow="The chapters that brought us here" title="Love Story Timeline" />
        <div className="timeline">
          {milestones.map((item) => <article className="timeline-item" key={item.title}>
            <div className="timeline-icon">{item.icon}</div><h3>{item.title}</h3><span className="eyebrow">{item.date}</span><p>{item.copy}</p>
          </article>)}
        </div>
      </section>

      <section className="photo-banner">
        <img src={image.banner} alt="An intimate moment between newlyweds" loading="lazy" />
        <div className="banner-copy"><p>Two souls, one story</p><h2>Simona <i>&</i> Noel</h2><p>And so the adventure continues</p></div>
      </section>

      <section className="section" id="party">
        <SectionHeading eyebrow="The people standing by our side" title="Bridesmaids & Groomsmen">
          <p className="section-intro">Our day would not be the same without these wonderful people beside us.</p>
        </SectionHeading>
        <div className="party-grid">
          {weddingParty.map((person) => <article className="party-card" key={person.name}>
            <img src={`https://images.unsplash.com/${person.src}?auto=format&fit=crop&w=400&h=400&q=85`} alt={person.name} loading="lazy" />
            <h3>{person.name}</h3><p>{person.role}</p>
          </article>)}
        </div>
      </section>

      <section className="rsvp-banner" id="rsvp">
        <img src={image.rsvp} alt="A peaceful landscape at golden hour" loading="lazy" />
        <div className="rsvp-copy"><p>Our day would not be the same without you</p><h2>We Can't Wait to See You</h2><a className="rsvp-button" href="mailto:hello@example.com?subject=Wedding%20RSVP">Kindly RSVP</a></div>
      </section>

      <div className="icon-strip" aria-label="Wedding celebrations">
        <span><Flower size={25} /></span><span><Rings size={25} /></span><span><Heart size={25} /></span><span><Champagne size={25} /></span><span><Cake size={25} /></span>
      </div>

      <section className="section">
        <SectionHeading eyebrow="The little things that make a day" title="Our Partners" />
        <div className="partner-grid">
          {partners.map((partner) => <article className="partner-card" key={partner.title}>
            <img src={`https://images.unsplash.com/${partner.src}?auto=format&fit=crop&w=600&q=85`} alt={partner.title} loading="lazy" />
            <h3>{partner.title}</h3><p>{partner.kind}</p>
          </article>)}
        </div>
      </section>

      <section id="location">
        <div className="map-panel">
          <img src="https://images.unsplash.com/photo-1524666041070-9f8766e9d4b8?auto=format&fit=crop&w=2000&q=80" alt="Aerial view of a countryside landscape" loading="lazy" />
          <div className="map-label"><MapPin size={17} /> Villa Tuscany · Italy</div>
        </div>
        <div className="section" style={{ paddingTop: 55, paddingBottom: 55 }}>
          <SectionHeading eyebrow="We saved you a seat" title="Join Us in Tuscany" />
          <p className="section-intro"><CalendarBlank size={14} /> Saturday, 19 June 2027 · Ceremony begins at 4:00 PM<br />Villa Tuscany, Tuscany, Italy</p>
          <a className="rsvp-button" style={{ color: "var(--ink)", borderColor: "var(--line)" }} href="https://maps.google.com/?q=Tuscany+Italy" target="_blank" rel="noreferrer">Explore the location</a>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-logo">S & N</div>
        <p className="eyebrow">With love, Simona & Noel</p>
        <div className="footer-links"><a href="#story">Our Story</a><a href="#gallery">Gallery</a><a href="#party">Wedding Party</a><a href="#location">Location</a><a href="#rsvp">RSVP</a></div>
        <p className="footer-note">MADE WITH LOVE · 19 JUNE 2027</p>
      </footer>
    </main>
  );
}