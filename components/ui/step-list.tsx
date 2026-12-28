"use client";

/*
 * The "How it works" cards.
 * With a mouse: the hovered card leans towards the cursor. It sets --tilt; the
 * styling is under .step-cards in globals.css.
 * On phones and tablets the cards stick on top of one another while scrolling, in CSS alone.
 */

const MAX_TILT = 5;

function follow(event: React.PointerEvent<HTMLOListElement>) {
  const item = (event.target as Element).closest("li");
  if (!item || event.pointerType !== "mouse") return;
  const box = item.getBoundingClientRect();
  const offset = (event.clientX - box.left) / box.width - 0.5; // -0.5 to 0.5
  const tilt = Math.max(-0.5, Math.min(0.5, offset)) * 2 * MAX_TILT;
  item.style.setProperty("--tilt", `${tilt.toFixed(2)}deg`);
}

export function StepList(props: React.ComponentProps<"ol">) {
  return <ol {...props} onPointerMove={follow} />;
}
