import { ButtonPicture } from "@/components/ui/button";
import { PILLARS, type PillarCode } from "@/components/ui/pillars";

const codes = Object.keys(PILLARS) as PillarCode[];
const PLAY = "M8 5.14v14l11-7z";

// An iPhone-style handset, evenly lit: metal rim, black bezel, side buttons, the
// pill cut-out and a status bar. The metal look comes from inset shadows: blurred
// lines clipped to the rim, light on its outer edge and dark against the bezel.
function PhoneFrame() {
  return (
    <svg aria-hidden viewBox="0 0 400 835" className="pointer-events-none absolute inset-0 size-full">
      <defs>
        <clipPath id="phone-rim">
          <path clipRule="evenodd" d="M65 1H335A60 60 0 0 1 395 61V774A60 60 0 0 1 335 834H65A60 60 0 0 1 5 774V61A60 60 0 0 1 65 1ZM65 7H335A54 54 0 0 1 389 61V774A54 54 0 0 1 335 828H65A54 54 0 0 1 11 774V61A54 54 0 0 1 65 7Z" />
        </clipPath>
        <filter id="phone-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
      </defs>

      {/* Buttons: action and volume on the left, power on the right */}
      <g fill="#4a4844" stroke="#8f8c85" strokeWidth="1">
        <rect x="1.5" y="150" width="7" height="30" rx="2" />
        <rect x="1.5" y="208" width="7" height="58" rx="2" />
        <rect x="1.5" y="280" width="7" height="58" rx="2" />
        <rect x="391.5" y="248" width="7" height="96" rx="2" />
      </g>

      {/* Rim, then bezel, each with the screen cut out */}
      <path fillRule="evenodd" fill="#4a4844" d="M65 1H335A60 60 0 0 1 395 61V774A60 60 0 0 1 335 834H65A60 60 0 0 1 5 774V61A60 60 0 0 1 65 1ZM65 13H335A48 48 0 0 1 383 61V774A48 48 0 0 1 335 822H65A48 48 0 0 1 17 774V61A48 48 0 0 1 65 13Z" />
      <g clipPath="url(#phone-rim)" fill="none">
        <g filter="url(#phone-soft)">
          <rect x="5" y="1" width="390" height="833" rx="60" stroke="#9a978f" strokeWidth="4.5" />
          <rect x="11" y="7" width="378" height="821" rx="54" stroke="#000" strokeWidth="5" />
        </g>
      </g>
      <path fillRule="evenodd" fill="#050505" d="M65 7H335A54 54 0 0 1 389 61V774A54 54 0 0 1 335 828H65A54 54 0 0 1 11 774V61A54 54 0 0 1 65 7ZM65 13H335A48 48 0 0 1 383 61V774A48 48 0 0 1 335 822H65A48 48 0 0 1 17 774V61A48 48 0 0 1 65 13Z" />

      {/* Pill cut-out with the camera in it */}
      <rect x="150" y="26" width="100" height="29" rx="14.5" fill="#050505" />
      <circle cx="232" cy="40.5" r="5" fill="#1d2733" />

      {/* Status bar: time, then signal, Wi-Fi and battery, spaced apart */}
      <g className="fill-foreground">
        <text x="76" y="45.5" textAnchor="middle" fontSize="14" fontWeight="700">
          9:41
        </text>
        {/* Icons at 70% size, well under the height of the cut-out */}
        <g transform="translate(324 40) scale(0.7) translate(-308 -46)">
          <path transform="translate(8 0)" d="M252 48h3v4h-3z M257 45h3v7h-3z M262 42h3v10h-3z M267 39h3v13h-3z" />
          <path transform="translate(17 0)" d="M283 52l-4-4.5a6 6 0 0 1 8 0z M276 44.5a10.5 10.5 0 0 1 14 0l-2.2 2.4a7 7 0 0 0-9.6 0z M273 41a15 15 0 0 1 20 0l-2.2 2.4a11.5 11.5 0 0 0-15.6 0z" />
          <g transform="translate(26 0)">
            <rect x="299" y="41" width="20" height="10" rx="2" />
            <rect x="297" y="39" width="24" height="14" rx="4" fill="none" className="stroke-foreground" strokeOpacity="0.5" />
            <path d="M323 44v4a2.5 2.5 0 0 0 0-4z" fillOpacity="0.5" />
          </g>
        </g>
      </g>
    </svg>
  );
}

/*
 * A picture of the Today screen inside a phone, with what the brief asks of it:
 * greeting, streak and week, three one-minute clips, "done" and past days. The
 * name and streak are made up, and nothing in it is interactive.
 */
export function AppPreview({ titles }: { titles: string[] }) {
  return (
    <div className="mx-auto w-full max-w-[24rem]">
      <div
        role="img"
        aria-label={`The Today screen: a greeting, your streak and three one-minute clips, swiped one at a time: ${titles.join(", ")}.`}
        className="relative aspect-[400/835] drop-shadow-[0_24px_40px_rgba(0,0,0,0.5)]">
        {/* The screen sits inside the frame drawn on top of it. */}
        <div className="absolute inset-x-[4%] inset-y-[1.4%] flex flex-col overflow-hidden rounded-[13.1%/5.9%] bg-background px-4 pb-5 pt-[4.5rem]">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xl font-bold tracking-tight">Good morning, Ada</p>
            {/* Streak count */}
            <p className="flex shrink-0 items-center gap-1 rounded-full bg-surface py-1 pl-2 pr-2.5 text-sm font-bold">
              <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-accent">
                {/* Flame: Material Design Icons by Pictogrammers */}
                <path d="M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2Z" />
              </svg>
              3
            </p>
          </div>

          {/* This week's days, straight on the screen: done, today, then still to come */}
          <ol className="mt-4 flex justify-between">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day, i) => (
              <li key={i} className="flex flex-col items-center gap-1.5">
                <span className="text-[0.6875rem] font-bold text-muted">{day}</span>
                <span
                  className={`flex size-7 items-center justify-center rounded-full ${
                    i < 3 ? "bg-accent" : i === 3 ? "border-2 border-accent" : "border border-border"
                  }`}
                >
                  {i < 3 && (
                    <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-none stroke-background" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  )}
                </span>
              </li>
            ))}
          </ol>

          {/* Today's clips, on a sheet that rises from the bottom of the screen */}
          <div className="relative -mx-4 -mb-5 mt-14 flex min-h-0 flex-1 flex-col bg-surface px-4 pb-5">
          {/* The sheet's arched top */}
          <svg aria-hidden viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-0 bottom-full h-4 w-full fill-surface sm:h-7">
            <path d="M0 10Q50 -10 100 10Z" />
          </svg>
          <p className="label relative mt-2 text-center text-[0.6875rem] text-muted">Today&apos;s 3 minutes</p>
          {/* Where you are in the day: one segment per clip, in its pillar colour. */}
          <div className="mt-4 flex gap-1.5">
            {codes.map((code, i) => (
              <span key={code} className={`h-1 flex-1 rounded-full ${i === 0 ? PILLARS[code].badge : "bg-border"}`} />
            ))}
          </div>
          {/* One upright clip at a time, swiped sideways: the next one peeks in from the edge.
              It runs under the floating buttons, so its details sit at the top. */}
          <ul className="-mr-4 mt-3 flex min-h-0 flex-1 items-start gap-3">
            {codes.map((code, i) => (
              <li key={code} className="relative aspect-[9/16] w-[80%] shrink-0 rounded-2xl bg-background p-3">
                <p className="label mb-1 flex gap-1 text-[0.5625rem]">
                  <span className={`rounded px-2 py-0.5 text-background ${PILLARS[code].badge}`}>{PILLARS[code].name}</span>
                  <span className="rounded bg-[#2e2e2e] px-2 py-0.5 text-foreground">1:00</span>
                </p>
                <p className="mt-0.5 overflow-hidden whitespace-nowrap [mask-image:linear-gradient(to_right,black_calc(100%-2.5rem),transparent)] text-[0.8125rem] font-semibold leading-tight">{titles[i]}</p>
                <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent">
                  <svg aria-hidden viewBox="0 0 24 24" className="size-7 fill-background">
                    <path d={PLAY} />
                  </svg>
                </span>
              </li>
            ))}
          </ul>

          </div>
          {/* Buttons floating over the videos, with a fade so they stay clear */}
          <div className="absolute inset-x-0 bottom-0 flex gap-2 bg-gradient-to-t from-background/90 to-transparent px-4 pb-9 pt-10">
            <ButtonPicture size="sm" className="flex-1">
              Mark day done
            </ButtonPicture>
            <ButtonPicture variant="light" size="sm" className="shrink-0">
              Past days
            </ButtonPicture>
          </div>
        </div>
        <PhoneFrame />
      </div>
    </div>
  );
}
