/** A quick pen stroke under a word, doubling back on itself. The parent must be `relative`. */
export function Scribble() {
  return (
    <svg aria-hidden viewBox="15 12 1240 70" className={`scribble pointer-events-none absolute -bottom-[0.14em] left-0 h-auto w-full overflow-visible fill-none stroke-foreground [stroke-width:22] lg:[stroke-width:13]`} strokeLinecap="round" strokeLinejoin="round">
      <path pathLength="1" d="M27 71C190 60 400 27 550 25C572 27 455 41 454 54C455 71 610 61 700 55C900 40 1050 40 1243 48" />
    </svg>
  );
}
