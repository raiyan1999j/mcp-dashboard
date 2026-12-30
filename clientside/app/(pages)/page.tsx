import SiteHeader from "./home/site-header";
import HeroSection from "./home/hero-section";
import StorySection from "./home/story-section";
import DateBanner from "./home/date-banner";
import GallerySection from "./home/gallery-section";
import TimelineSection from "./home/timeline-section";
import PartySection from "./home/party-section";
import RsvpSection from "./home/rsvp-section";
import PartnersSection from "./home/partners-section";
import LocationSection from "./home/location-section";
import SiteFooter from "./home/site-footer";

export default function HomePage() {
  return (
    <main className="overflow-hidden">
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