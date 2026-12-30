import SiteHeader from "./site-header";
import HeroSection from "./hero-section";
import StorySection from "./story-section";
import DateBanner from "./date-banner";
import GallerySection from "./gallery-section";
import TimelineSection from "./timeline-section";
import PartySection from "./party-section";
import RsvpSection from "./rsvp-section";
import PartnersSection from "./partners-section";
import LocationSection from "./location-section";
import SiteFooter from "./site-footer";

export default function HomePage() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <HeroSection />
      <StorySection />
      <DateBanner />
      <GallerySection />
      <TimelineSection />
      <DateBanner variant="closing" />
      <PartySection />
      <RsvpSection />
      <PartnersSection />
      <LocationSection />
      <SiteFooter />
    </main>
  );
}