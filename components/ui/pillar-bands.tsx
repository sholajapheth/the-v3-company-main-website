import { PILLARS } from "@/components/ui/pillars";

// Where each band crosses and how it leans: Verbal, Vocal, Visual. Higher up on
// phones, where the photo leaves less room to read the words beside it.
const LAYOUT = [
  "top-[9%] -rotate-[1.5deg] sm:top-[12%]",
  "top-[30%] rotate-[3deg] sm:top-[38%]",
  "top-[54%] -rotate-3 sm:top-[62%]",
];

/* Enough repeats to fill a band on a very wide screen. */
const REPEATS = 14;
const SHIFT = ["", "-ml-24", "-ml-12"];

/*
 * Three tilted bands, one per V, behind the hero photo. They are
 * decoration: screen readers get the three names once, from the list.
 */
export function PillarBands() {
  const pillars = Object.values(PILLARS);

  return (
    <>
      <ul aria-label="The three Vs" className="sr-only">
        {pillars.map((pillar) => (
          <li key={pillar.name}>{pillar.name}</li>
        ))}
      </ul>
      {pillars.map((pillar, i) => (
        <div
          key={pillar.name}
          aria-hidden
          className={`absolute left-1/2 w-[130vw] -translate-x-1/2 overflow-hidden whitespace-nowrap py-1.5 text-5xl font-extrabold uppercase leading-tight tracking-[-0.02em] text-[#181818] shadow-[0_6px_18px_rgba(0,0,0,0.08)] sm:py-2 sm:text-8xl lg:text-9xl ${pillar.badge} ${LAYOUT[i]}`}
        >
          {/* Shifted by a different amount on each band, so the words don't line up. */}
          <div className={`flex w-max ${SHIFT[i]}`}>
            {Array.from({ length: REPEATS }, (_, n) => (
              <span key={n} className="flex items-center">
                {pillar.name}
                <span className="mx-[0.4em] text-[0.7em]">✦</span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
