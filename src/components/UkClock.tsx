"use client";

import { useEffect, useState } from "react";

const START = 9;
const END = 17.5;

function ukNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return { hour, minute };
}

/** Live UK time with an online / back-at-09:00 note; shows nothing until it runs in the browser */
export function UkClock() {
  const [now, setNow] = useState<{ hour: number; minute: number } | null>(null);

  useEffect(() => {
    const tick = () => setNow(ukNow());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (!now) return <p className="clock clock-empty" aria-hidden="true" />;
  const h = now.hour + now.minute / 60;
  const open = h >= START && h < END;
  const time = `${String(now.hour).padStart(2, "0")}:${String(now.minute).padStart(2, "0")}`;

  return (
    <p className={`clock${open ? " clock-open" : ""}`}>
      <i aria-hidden="true" />
      <span>
        It is <b>{time}</b> in the UK. {open ? "We are at our desks." : "We are back at 09:00 UK time."}
      </span>
    </p>
  );
}
