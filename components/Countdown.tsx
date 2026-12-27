"use client";

import { useEffect, useState } from "react";

// Update this date when the wedding date is confirmed.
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
    <div className="countdown" aria-label="Time remaining until the wedding">
      {Object.entries(time).map(([label, value]) => (
        <div className="countdown-item" key={label}>
          <span className="countdown-number">{String(value).padStart(2, "0")}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
      <div className="countdown-item">
        <span className="countdown-number">♡</span>
        <span className="countdown-label">Together</span>
      </div>
    </div>
  );
}