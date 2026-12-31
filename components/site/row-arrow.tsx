"use client";

import { useEffect, useRef } from "react";
import { Arrow } from "./arrow";

// Where the arrow can be: waiting bottom left, at rest, or gone to the top right.
const WAITING = "-100% 100%";
const REST = "0% 0%";
const GONE = "100% -100%";

// A laptop with a mouse. Elsewhere the arrow simply sits at rest (see globals.css).
const HOVERS = "(width >= 64rem) and (hover: hover)";

/*
 * The arrow on a row. Hovering or focusing the row brings it in along its own
 * diagonal from the bottom left; leaving sends it out to the top right. It never
 * fades: the edges of its window cut it off. Each move starts from wherever the
 * arrow is, so sweeping the cursor across rows cannot make it jump.
 */
export function RowArrow() {
  const mover = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const arrow = mover.current!;
    const row = arrow.closest("a")!;
    const hovers = window.matchMedia(HOVERS);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    const clear = () => arrow.getAnimations().forEach((animation) => animation.cancel());

    const move = (coming: boolean) => {
      if (!hovers.matches) return;
      const now = getComputedStyle(arrow).translate;
      const x = now === "none" ? 0 : parseFloat(now);
      // Once it has fully left, it comes back from the bottom left again.
      const from = coming && x >= 99 ? WAITING : now;
      // A fresh arrival waits a moment for the columns to make room.
      const fresh = coming && (from === WAITING || x <= -99);
      clear();
      arrow.animate([{ translate: from }, { translate: coming ? REST : GONE }], {
        duration: still.matches ? 0 : coming ? 500 : 400,
        delay: fresh && !still.matches ? 120 : 0,
        easing: coming ? "cubic-bezier(0.22, 1, 0.36, 1)" : "cubic-bezier(0.65, 0, 0.35, 1)",
        fill: "both",
      });
    };

    const enter = () => move(true);
    // Stays while the other of mouse and keyboard still holds the row.
    const leave = () => !row.matches(":focus-visible") && move(false);
    const focus = () => row.matches(":focus-visible") && move(true);
    const blur = () => !row.matches(":hover") && arrow.getAnimations().length > 0 && move(false);

    row.addEventListener("pointerenter", enter);
    row.addEventListener("pointerleave", leave);
    row.addEventListener("focus", focus);
    row.addEventListener("blur", blur);
    hovers.addEventListener("change", clear);
    return () => {
      row.removeEventListener("pointerenter", enter);
      row.removeEventListener("pointerleave", leave);
      row.removeEventListener("focus", focus);
      row.removeEventListener("blur", blur);
      hovers.removeEventListener("change", clear);
      clear();
    };
  }, []);

  return (
    <span ref={mover} className="row-arrow block">
      <Arrow className="block size-3.5 lg:size-5" />
    </span>
  );
}
