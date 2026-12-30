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
      <div className="mx-auto mt-[42px] grid max-w-[940px] grid-cols-[1.4fr_.7fr_.7fr] grid-rows-[150px_150px] gap-3 max-[700px]:grid-cols-2 max-[700px]:grid-rows-[190px_130px_130px] max-[700px]:gap-2">
        {photos.map((photo, index) => (
          <button className={`relative cursor-zoom-in overflow-hidden border-0 bg-[#eee] p-0 text-left ${index === 0 ? "row-span-2 max-[700px]:row-span-2" : ""} ${index === 3 ? "col-start-2 max-[700px]:col-auto" : ""}`} key={photo.src} onClick={() => setActive(index)} aria-label={`Open photo: ${photo.alt}`}>
            <img className="h-full w-full object-cover transition-transform duration-[600ms] hover:scale-[1.045]" src={photo.src} alt={photo.alt} loading="lazy" />
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="fixed inset-0 z-20 grid place-items-center bg-[#171713ed] p-[5vw]" role="dialog" aria-modal="true" aria-label="Wedding photo viewer" onClick={() => setActive(null)}>
          <button className="absolute top-[22px] right-7 border border-white/40 bg-transparent px-3.5 py-2.5 text-white" onClick={() => setActive(null)} aria-label="Close photo viewer"><X size={22} /></button>
          <img className="max-h-[85vh] max-w-full object-contain" src={photos[active].src} alt={photos[active].alt} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </>
  );
}