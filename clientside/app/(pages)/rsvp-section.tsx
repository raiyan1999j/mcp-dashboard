"use client";

const rsvpImage = "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2200&q=85";

export default function RsvpSection() {
  return (
    <section className="rsvp-banner" id="rsvp">
      <img src={rsvpImage} alt="A peaceful landscape at golden hour" loading="lazy" />
      <div className="rsvp-copy">
        <p>Our day would not be the same without you</p>
        <h2>We Can't Wait to See You</h2>
        <a className="rsvp-button" href="mailto:hello@example.com?subject=Wedding%20RSVP">Kindly RSVP</a>
      </div>
    </section>
  );
}