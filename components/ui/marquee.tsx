/*
 * Circles riding the top of a large wheel, so they travel along an arc that spans
 * the screen. Plain CSS. --r (radius) follows the screen width, --s is the circle
 * size, --step the angle between circles and --d the time for one turn. With
 * reduced motion the items wrap and stay still instead.
 */

// Circles on the wheel at each screen size. Each must be a multiple of the list length.
const PHONE = 24;
const TABLET = 24;
const DESKTOP = 60;

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div
      className={`relative h-52 overflow-hidden [--d:70s] [--r:150vw] [--s:7.5rem] [--step:15deg] motion-reduce:h-auto sm:h-60 sm:[--d:90s] sm:[--r:80vw] sm:[--s:7rem] lg:h-[calc(10vw+5rem)] lg:[--d:210s] lg:[--r:110vw] lg:[--s:9.5vw] lg:[--step:6deg] ${className}`}
    >
      {/* A zero-size point at the wheel's centre, below the visible strip. */}
      <ul className="absolute left-1/2 top-[calc(var(--r)+var(--s)/2+2px)] h-0 w-0 animate-wheel [animation-duration:var(--d)] motion-reduce:static motion-reduce:flex motion-reduce:h-auto motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-3 motion-reduce:px-3 motion-reduce:pb-6">
        {Array.from({ length: DESKTOP }, (_, n) => {
          const item = items[n % items.length];
          const hidden = n >= TABLET ? "max-lg:hidden" : n >= PHONE ? "max-sm:hidden" : "";
          const repeat = n >= items.length;

          return (
            <li
              key={n}
              aria-hidden={repeat || undefined}
              style={{ "--i": n } as React.CSSProperties}
              className={`absolute left-0 top-0 flex size-(--s) origin-top-left items-center justify-center rounded-full bg-white p-2 text-center font-mono text-[0.8125rem] font-bold uppercase leading-tight tracking-wide text-background [transform:rotate(calc(var(--i)*var(--step)))_translateY(calc(-1*var(--r)))_translate(-50%,-50%)] motion-reduce:static motion-reduce:[transform:none] lg:text-[clamp(0.6875rem,0.95vw,1rem)] ${hidden} ${repeat ? "motion-reduce:hidden" : ""}`}
            >
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
