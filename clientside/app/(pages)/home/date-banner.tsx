"use client";

type DateBannerProps = { variant?: "save-date" | "closing" };

export default function DateBanner({ variant = "save-date" }: DateBannerProps) {
  const isClosing = variant === "closing";
  const image = isClosing
    ? "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=2200&q=85"
    : "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=2200&q=85";

  return (
    <section className="relative grid h-[clamp(230px,34vw,440px)] place-items-center overflow-hidden" id={isClosing ? undefined : "date"}>
      <img className="absolute inset-0 h-full w-full object-cover" src={image} alt={isClosing ? "An intimate moment between newlyweds" : "Romantic wedding bouquet and botanical details"} loading="lazy" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(28,35,28,.27),rgba(28,35,28,.08),rgba(28,35,28,.25))]" />
      <div className="relative z-10 text-center text-white">
        {isClosing ? (
          <>
            <p className="text-[9px] uppercase tracking-[.3em]">Two souls, one story</p>
            <h2 className="my-0 font-[family-name:var(--font-display)] text-[clamp(36px,5vw,64px)] uppercase tracking-[.06em]">Simona <i>&</i> Noel</h2>
            <p className="text-[9px] uppercase tracking-[.3em]">And so the adventure continues</p>
          </>
        ) : (
          <>
            <p className="text-[9px] uppercase tracking-[.3em]">Mark your calendar</p>
            <h2 className="my-0 font-[family-name:var(--font-display)] text-[clamp(36px,5vw,64px)] uppercase tracking-[.06em]">Save the Date</h2>
            <p className="text-[9px] uppercase tracking-[.3em]">Saturday · 19 June 2027</p>
          </>
        )}
      </div>
    </section>
  );
}