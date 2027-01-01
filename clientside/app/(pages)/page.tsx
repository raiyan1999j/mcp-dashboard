import Banner from "../../components/home/banner";
import ProfileHighlights from "../../components/home/profile-highlights";
import NumberHighlights from "../../components/home/number-highlights";
import HowItWorks from "../../components/home/how-it-works";
import AboutAdvertisement from "../../components/home/about-advertisement";

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <Banner />
      <ProfileHighlights />
      <NumberHighlights />
      <HowItWorks />
      <AboutAdvertisement />
    </main>
  );
}
