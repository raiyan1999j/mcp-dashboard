"use client";

import { useState } from "react";
import { X } from "@phosphor-icons/react";

const photos = [
  { src: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85", alt: "Newlyweds embracing beside a vintage car" },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85", alt: "Romantic wedding details and flowers" },
  { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85", alt: "Couple sharing a joyful wedding moment" },
  { src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85", alt: "Elegant wedding ceremony setting" },
];

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <button className="gallery-tile" key={photo.src} onClick={() => setActive(index)} aria-label={`Open photo: ${photo.alt}`}>
            {/* Remote images are intentionally used so the page works without local assets. */}
            <img src={photo.src} alt={photo.alt} loading="lazy" />
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Wedding photo viewer" onClick={() => setActive(null)}>
          <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close photo viewer"><X size={22} /></button>
          <img src={photos[active].src} alt={photos[active].alt} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </>
  );
}