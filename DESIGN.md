# V3 design system (website)

Tokens live in `app/globals.css`; shared pieces in `components/ui/`. Sources: the redesign
brief (27 Dec 2026) and the V3 Company Profile.

## Colour

| Token | Value | Use |
|---|---|---|
| `background` | `#181818` | Page |
| `surface` | `#222222` | Hero panel, phone sheet |
| `foreground` | `#F4F2EF` | Text, step cards |
| `muted` | `#A8A5A0` | Secondary text |
| `accent` | `#E8702E` | Actions, progress marks, scrollbar, the "Why V3?" note |
| `verbal` | `#8AB8FF` | Verbal tags |
| `vocal` | `#BFA3FF` | Vocal tags |
| `visual` | `#6FD3B3` | Visual tags |
| `border` | `#383735` | Dividers |

The lower part of the landing page is darker, `#0A0A0A`. The neutrals and pillar colours are
proposals, still to be confirmed against the logo files. Pillar colours are for tags only,
never buttons.

## Type

- Switzer (variable, `public/fonts/`): everything by default. Headlines are semibold with tight tracking.
- Lora italic: "That's it" and "Why V3?" only.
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
- Step cards rise and lean on hover; on phones and tablets (below `lg`) they stack as you scroll.
- The floating Sign in button eases in over 250ms, once half the hero has scrolled away.
- All of it is still under `prefers-reduced-motion`.

## Rules

- One job and one main button per screen.
- Say "3 minutes a day", never "3 videos a day".
- Design at 360px and 1280px. Nothing autoplays with sound or video.
- The brief asks for under 300 KB per page before video. The page is about 308 KB, mostly scripts,
  fonts and the images.
