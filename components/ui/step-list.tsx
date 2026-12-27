"use client";

import { useEffect, useRef } from "react";

/*
 * The "How it works" cards.
 * With a mouse: the hovered card leans towards the cursor. It sets --tilt; the
 * styling is under .step-cards in globals.css.
 * On phones and tablets: the cards stick on top of one another while scrolling, and each one
 * shrinks and dims as later cards cover it, so it seems to move to the back.
 */

const MAX_TILT = 5;
const SHRINK = 0.06; // per card on top
const DIM = 0.18; // per card on top

function follow(event: React.PointerEvent<HTMLOListElement>) {
  const item = (event.target as Element).closest("li");
  if (!item || event.pointerType !== "mouse") return;
  const box = item.getBoundingClientRect();
  const offset = (event.clientX - box.left) / box.width - 0.5; // -0.5 to 0.5
  const tilt = Math.max(-0.5, Math.min(0.5, offset)) * 2 * MAX_TILT;
  item.style.setProperty("--tilt", `${tilt.toFixed(2)}deg`);
}

export function StepList(props: React.ComponentProps<"ol">) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    // Matches Tailwind's `max-lg`, where the cards are stacked.
    const stacked = window.matchMedia("(width < 64rem) and (prefers-reduced-motion: no-preference)");
    const cards = Array.from(list.children) as HTMLElement[];
    let frame = 0;

    const update = () => {
      frame = 0;
      // Walk from the top of the pile down, adding up how much covers each card.
      let covering = 0;
      for (let i = cards.length - 1; i >= 0; i--) {
        const card = cards[i];
        card.style.scale = stacked.matches ? String(1 - SHRINK * covering) : "";
        card.style.filter = stacked.matches ? `brightness(${1 - DIM * covering})` : "";
        // How far this card has travelled onto the one before it, from 0 to 1.
        const away = card.getBoundingClientRect().top - parseFloat(getComputedStyle(card).top);
        covering += Math.max(0, Math.min(1, 1 - away / card.offsetHeight));
      }
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <ol {...props} ref={ref} onPointerMove={follow} />;
}
