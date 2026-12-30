"use client";

import { useEffect, useState } from "react";

const WEDDING_DATE = new Date("2027-06-19T16:00:00");
type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

function getTimeLeft(): TimeLeft {
  const distance = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance / 3600000) % 24),
    minutes: Math.floor((distance / 60000) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

export default function Countdown() {
  const [time, setTime] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    setTime(getTimeLeft());
    const timer = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto mt-10 flex max-w-[720px] justify-center gap-3 max-[700px]:gap-[5px]" aria-label="Time remaining until the wedding">
      {Object.entries(time).map(([label, value]) => (
        <div className="w-28 border border-[var(--line)] bg-white/60 px-2 py-3.5 text-center max-[700px]:w-1/5 max-[700px]:px-0.5 max-[700px]:py-2.5" key={label}>
          <span className="block font-[family-name:var(--font-display)] text-[34px] text-[var(--terracotta)] max-[700px]:text-[25px]">{String(value).padStart(2, "0")}</span>
          <span className="mt-1 block text-[8px] uppercase tracking-[.17em] text-[var(--muted)] max-[700px]:text-[7px] max-[700px]:tracking-[.06em]">{label}</span>
        </div>
      ))}
      <div className="w-28 border border-[var(--line)] bg-white/60 px-2 py-3.5 text-center max-[700px]:w-1/5 max-[700px]:px-0.5 max-[700px]:py-2.5">
        <span className="block font-[family-name:var(--font-display)] text-[34px] text-[var(--terracotta)] max-[700px]:text-[25px]">♡</span>
        <span className="mt-1 block text-[8px] uppercase tracking-[.17em] text-[var(--muted)] max-[700px]:text-[7px] max-[700px]:tracking-[.06em]">Together</span>
      </div>
    </div>
  );
}