"use client";

import { useEffect, useRef, useState } from "react";

// Ignore a scroll smaller than this, so a resting thumb doesn't flick the header.
const NUDGE = 4;

/*
 * Holds the header at the top of the screen. It slides out of the way on the way
 * down the page and back as soon as the visitor scrolls up.
 */
export function HeaderReveal({ children }: { children: React.ReactNode }) {
  const bar = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const scrolled = () => {
      const y = window.scrollY;
      const moved = y - last;
      if (Math.abs(moved) < NUDGE && y > 0) return;
      last = y;
      setAway(y > bar.current!.offsetHeight && moved > 0);
    };
    window.addEventListener("scroll", scrolled, { passive: true });
    return () => window.removeEventListener("scroll", scrolled);
  }, []);

  return (
    <div
      ref={bar}
      className={`sticky top-0 z-40 bg-background transition-[translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:translate-y-0 motion-reduce:transition-none ${away ? "-translate-y-full" : ""}`}
    >
      {children}
    </div>
  );
}
