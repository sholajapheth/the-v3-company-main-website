"use client";

import { useSyncExternalStore } from "react";

const DAY = 86_400_000;
const START = Date.UTC(2027, 0, 2) / DAY;

// Whole days until 2 Jan, counted on Lagos time (UTC+1, no daylight saving).
const daysToGo = () => START - Math.floor((Date.now() + 3_600_000) / DAY);
const never = () => () => {};

function words(days: number | null) {
  // The built page can't know today's date, so it starts with the date itself.
  if (days === null) return "Kicks off 2 Jan";
  if (days > 1) return `Kicks off in ${days} days`;
  if (days === 1) return "Kicks off tomorrow";
  if (days === 0) return "Kicks off today";
  return "The challenge is on";
}

export function KickoffBadge({ className }: { className: string }) {
  const days = useSyncExternalStore(never, daysToGo, () => null);
  return <p className={className}>{words(days)}</p>;
}
