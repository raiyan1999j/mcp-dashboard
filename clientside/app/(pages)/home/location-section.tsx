"use client";

import { CalendarBlank, MapPin } from "@phosphor-icons/react";
import SectionHeading from "../section-heading";

const mapImage = "https://images.unsplash.com/photo-1524666041070-9f8766e9d4b8?auto=format&fit=crop&w=2000&q=80";

export default function LocationSection() {
  return (
    <section id="location">
      <div className="map-panel">
        <img src={mapImage} alt="Aerial view of a countryside landscape" loading="lazy" />
        <div className="map-label"><MapPin size={17} /> Villa Tuscany · Italy</div>
      </div>
      <div className="section section--location-copy">
        <SectionHeading eyebrow="We saved you a seat" title="Join Us in Tuscany" />
        <p className="section-intro"><CalendarBlank size={14} /> Saturday, 19 June 2027 · Ceremony begins at 4:00 PM<br />Villa Tuscany, Tuscany, Italy</p>
        <a className="rsvp-button rsvp-button--dark" href="https://maps.google.com/?q=Tuscany+Italy" target="_blank" rel="noreferrer">Explore the location</a>
      </div>
    </section>
  );
}