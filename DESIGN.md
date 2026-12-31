# V3 design system (website)

The sections up to "Company pages" describe `/challenge`. The company site, under `app/(site)`,
has its own rules in that last section.

Shared with the streaks app. Sign-in, Today and admin notes apply there, not here.

Tokens live in `app/globals.css`; shared pieces in `components/ui/`. Sources: the redesign
brief (27 Dec 2026) and `brand/The V3 Company Profile.pdf`.

## Colour

Two themes, set with `data-theme`. Dark is the default, now used only by admin. The landing, sign-in and Today
pages are light, with the landing page's floating Sign in and closing section dark.

| Token | Dark | Use |
|---|---|---|
| `background` | `#181818` | Page |
| `surface` | `#222222` | Hero panel |
| `foreground` | `#F4F2EF` | Text |
| `muted` | `#A8A5A0` | Secondary text |
| `accent` | `#E8702E` | Actions, progress marks, scrollbar, the "Why V3?" note |
| `verbal` | `#8AB8FF` | Verbal tags |
| `vocal` | `#BFA3FF` | Vocal tags |
| `visual` | `#6FD3B3` | Visual tags |
| `border` | `#383735` | Dividers |

Light: `background` `#F4F1ED`, `surface` `#F9F7F5`, `foreground` `#1A1918`, `muted` `#5F5C57`,
`border` `#D9D1C9`; the accent and pillar colours are the same.

The "How it works" cards are green `#2F6B55`, periwinkle `#8FA2F8` and plum `#8A2F55`, with cream
`#F8F1E4` text on the dark ones. Their stickers are periwinkle, orange and lime `#E9F8B8`.

The closing part of the landing page is `#0A0A0A`. The stroke under "That's it" matches the text. The neutrals and pillar colours are
proposals, still to be confirmed against the logo files. Pillar colours are for tags only,
never buttons.

## Type

- Switzer (variable, `public/fonts/`): everything by default. Headlines are semibold with tight tracking.
- Lora italic: "That's it" and the city on the conference ticket only.
- Patrick Hand (`font-hand`, basic Latin only): the scrapbook founder print, its note and "Why V3?".
- Geist Mono (`font-mono`): buttons, pills and the date badge. Uppercase, `tracking-wide`.
- `label` utility: 12px, bold, uppercase, letter-spaced, for tags.

## Space and shape

- Page gutter 20px on phones, 40px from `sm`. Content width up to 100rem.
- Cards 12px radius. Audience pills and hero circles are fully round; video tags are only
  slightly rounded.
- A shallow arc marks the end of the hero, the change to the darker band, and the top of the sheet in the phone.

## Buttons

`ButtonLink` is a "key": the face presses down onto a fixed edge. `primary` (orange) is the main
action, `light` (white) is secondary. Sizes: `sm` (header), `md`, and `huge` (closing Start).

## Motion

- The skills wheel and the audience row loop continuously; only the row pauses on hover.
- Step cards rise and lean on hover; on phones and tablets (below `lg`) each has its own tilt
  and they stack as you scroll, at full size.
- The floating Sign in button eases in over 250ms, once half the hero has scrolled away.
- In the hero the line under "That's it" draws itself. The bands for the three Vs behind the
  photo stay still.
- All of it is still under `prefers-reduced-motion`.

## Rules

- One job and one main button per screen.
- Say "3 minutes a day", never "3 videos a day".
- Design at 360px and 1280px. Nothing autoplays with sound or video until the viewer taps play;
  the lesson player then runs the day's clips in turn.
- The brief asks for under 300 KB per page before video. The landing page is about 465 KB,
  mostly scripts, three fonts and the images.

## Company pages

The readers are HR and learning leads, executives and busy professionals: less playful than the
challenge page, no less inventive. Its wrapper carries `data-site`, which sets these colours in
`app/globals.css`.

- **Colour:** orange `#E8620A`, black and cream `#FBF9F1`, cooling to `#F1F0EC` while the home
  page's scenario is on screen, and white for "I'm here for". The orange button has a white label. Pillar colours are shades of
  the orange. Always name a pillar in words too.
- **Type:** Switzer for everything, Geist Mono for buttons, Lora italic as a rare accent.
- **Surfaces:** flat beige blocks. No sticker icons, tilted cards or handwritten notes.
- **Photos** of Winfrey are in colour for now. The home page portrait is a cut-out with a cream
  border on the `sunset-wash` gradient, the one place the site leaves the orange palette.
- **Motion:** GSAP drives the scenario (`components/site/story.tsx`) and the "I'm here for" rows;
  the rest is CSS. Respect `prefers-reduced-motion`.
- **Content:** no invented clients, quotes, credentials, prices or dates. Unconfirmed facts stay
  empty in `lib/content/` and off the page. The customer reply in the scenario is made up to show
  the method; never present it as real.
- Design at 360px and 1280px. Keep a page under 300 KB before video.
