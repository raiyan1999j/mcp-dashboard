"use client";

type DateBannerProps = { variant?: "save-date" | "closing" };

export default function DateBanner({ variant = "save-date" }: DateBannerProps) {
  const isClosing = variant === "closing";
  const image = isClosing
    ? "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=2200&q=85"
    : "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=2200&q=85";

  return (
    <section className="photo-banner" id={isClosing ? undefined : "date"}>
      <img src={image} alt={isClosing ? "An intimate moment between newlyweds" : "Romantic wedding bouquet and botanical details"} loading="lazy" />
      <div className="banner-copy">
        {isClosing ? <><p>Two souls, one story</p><h2>Simona <i>&</i> Noel</h2><p>And so the adventure continues</p></> : <><p>Mark your calendar</p><h2>Save the Date</h2><p>Saturday · 19 June 2027</p></>}
      </div>
    </section>
  );
}