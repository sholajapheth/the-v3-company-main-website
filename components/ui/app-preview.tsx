import { ButtonPicture } from "@/components/ui/button";
import { PILLARS, type PillarCode } from "@/components/ui/pillars";
import { stickerIcons } from "@/components/ui/sticker";

const codes = Object.keys(PILLARS) as PillarCode[];
const PLAY = "M8 5.14v14l11-7z";

const sideButtons = [
  { x: 1.5, y: 150, height: 30 },
  { x: 1.5, y: 208, height: 58 },
  { x: 1.5, y: 280, height: 58 },
  { x: 391.5, y: 248, height: 96 },
].map((button) => <rect key={button.y} width="7" rx="2" {...button} />);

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
        <clipPath id="phone-buttons">{sideButtons}</clipPath>
        <filter id="phone-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
      </defs>

      {/* Buttons: action and volume on the left, power on the right, shaded like the rim */}
      <g fill="#dcdcd7">{sideButtons}</g>
      <g clipPath="url(#phone-buttons)">
        <g filter="url(#phone-soft)" fill="none" stroke="#000" strokeOpacity="0.65" strokeWidth="3">
          {sideButtons}
        </g>
      </g>

      {/* Rim, then bezel, each with the screen cut out */}
      <path fillRule="evenodd" fill="#e8e8e3" d="M65 1H335A60 60 0 0 1 395 61V774A60 60 0 0 1 335 834H65A60 60 0 0 1 5 774V61A60 60 0 0 1 65 1ZM65 13H335A48 48 0 0 1 383 61V774A48 48 0 0 1 335 822H65A48 48 0 0 1 17 774V61A48 48 0 0 1 65 13Z" />
      <g clipPath="url(#phone-rim)" fill="none">
        <g filter="url(#phone-soft)">
          <rect x="5" y="1" width="390" height="833" rx="60" stroke="#bababa" strokeWidth="3" />
          <rect x="11" y="7" width="378" height="821" rx="54" stroke="#b4b4ae" strokeWidth="3.5" />
          {/* The polished line where the light catches it */}
          <rect x="8" y="4" width="384" height="827" rx="57" stroke="#f7f7f4" strokeWidth="2" />
          {/* Shade along the outermost edge */}
          <rect x="5" y="1" width="390" height="833" rx="60" stroke="#000" strokeOpacity="0.65" strokeWidth="4" />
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
 * A picture of the Today screen in the streaks app, inside a phone.
 * The name, streak and titles are made up, and nothing in it is interactive.
 */
export function AppPreview({ titles }: { titles: string[] }) {
  return (
    <div data-theme="light" className="mx-auto w-full max-w-[24rem]">
      <div
        role="img"
        aria-label={`The Today screen: a greeting, your streak, your week and three one-minute clips, swiped one at a time: ${titles.join(", ")}.`}
        className="relative aspect-[400/835] drop-shadow-[0_24px_40px_rgba(40,30,20,0.28)]">
        {/* The screen sits inside the frame drawn on top of it. */}
        <div className="absolute inset-x-[4%] inset-y-[1.4%] flex flex-col overflow-hidden rounded-[13.1%/5.9%] bg-background px-4 pt-[4.5rem]">
          <div className="flex items-start justify-between gap-2">
            <p className="text-2xl font-semibold leading-none tracking-[-0.03em]">
              Good morning,<span className="block">Ada</span>
            </p>
            {/* Streak count */}
            <p className="flex shrink-0 items-center gap-1 rounded-full bg-white py-1 pl-2 pr-2.5 text-sm font-bold">
              <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-accent">
                <path d={stickerIcons.flame} />
              </svg>
              3
            </p>
          </div>

          {/* This week: done, today, then still to come */}
          <ol className="mt-4 flex justify-between">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day, i) => (
              <li key={day} className="flex flex-col items-center gap-1.5">
                <span className="text-[0.6875rem] font-bold text-muted">{day}</span>
                <span
                  className={`flex size-7 items-center justify-center rounded-full ${
                    i < 3 ? "bg-accent" : i === 3 ? "border-2 border-accent" : "border border-border"
                  }`}
                >
                  {i < 3 && (
                    <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-none stroke-[#181818]" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  )}
                </span>
              </li>
            ))}
          </ol>

          {/* Today's clips, on a sheet that rises from the bottom of the screen */}
          <div className="relative -mx-4 mt-9 flex min-h-0 flex-1 flex-col bg-white px-4">
            <svg aria-hidden viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-0 bottom-full h-5 w-full fill-white">
              <path d="M0 10Q50 -10 100 10Z" />
            </svg>
            <p className="label relative pt-1 text-center text-[0.6875rem] text-muted">Today&apos;s 3 minutes</p>
            <p className="mt-2 text-center text-lg font-semibold tracking-[-0.02em]">Cut the filler</p>
            {/* Where you are in the day: one segment per clip, in its pillar colour. */}
            <div className="mt-3 flex gap-1.5">
              {codes.map((code, i) => (
                <span key={code} className={`h-1 flex-1 rounded-full ${i === 0 ? PILLARS[code].badge : "bg-border"}`} />
              ))}
            </div>
            {/* One upright clip at a time: the next one peeks in from the edge. */}
            <ul className="-mr-4 mt-3 flex min-h-0 flex-1 items-start gap-3">
              {codes.map((code, i) => (
                <li key={code} className="relative w-[84%] shrink-0 rounded-2xl bg-background p-2.5">
                  <p className="label flex gap-1 text-[0.5625rem]">
                    <span className={`rounded px-2 py-0.5 text-[#181818] ${PILLARS[code].badge}`}>{PILLARS[code].name}</span>
                    <span className="rounded bg-white px-2 py-0.5">1:00</span>
                  </p>
                  <p className="mt-1.5 truncate text-[0.8125rem] font-semibold">{titles[i]}</p>
                  <span className="relative mt-1.5 block aspect-[9/16] rounded-xl bg-white">
                    <span className="absolute left-1/2 top-[30%] flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent">
                      <svg aria-hidden viewBox="0 0 24 24" className="size-7 fill-[#181818]">
                        <path d={PLAY} />
                      </svg>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* The button floats over the clips, with a fade so it stays clear */}
          <div className="absolute inset-x-0 bottom-0 flex bg-gradient-to-t from-white via-white/90 to-transparent px-4 pb-7 pt-10">
            <ButtonPicture size="sm" className="flex-1">
              Mark day done
            </ButtonPicture>
          </div>
        </div>
        <PhoneFrame />
      </div>
    </div>
  );
}
