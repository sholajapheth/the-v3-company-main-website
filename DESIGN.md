# V3 design system (website)

Tokens live in `app/globals.css`. The source of truth is the challenge app's `DESIGN.md`; this file
records what the company site shares with it and where it differs.

## Shared with the app

- **Colour:** orange (`#E8620A`), black and warm white only. The light page is cream, `#FBF9F1` (the app uses `#F7F4F2`). Pillar colours are shades of the orange,
  used for tags and large pillar names, never buttons. Always name a pillar in words too.
- **Type:** Switzer for everything, Geist Mono for buttons and tabs, Lora italic as a rare accent.
- **Buttons:** the press-down "key" in `components/ui/button.tsx`. The orange button has a white
  label (the app uses near-black).
- **Arcs** between light and dark bands. Company pages are light, with dark bands set by `data-theme`.

## Company site

The readers are HR and learning leads, executives and busy professionals: less playful than the
app, no less inventive.

- No sticker icons, tilted cards, spinning wheels or handwritten notes. `/challenge` is the exception.
- Photos of Winfrey are in colour for now, with the `grain` utility where framed. The founder portrait on the home
  page is a sticker (cut-out with her chair and a cream border) on the `sunset-wash` utility (grainy orange and yellow with a touch of pink), the one
  place the site leaves the orange palette.
- One orange button per page. The header has none.
- Nothing moves until tapped or scrolled. GSAP with ScrollTrigger drives the scroll story
  (`components/site/story.tsx`); everything else is CSS and SVG. Respect `prefers-reduced-motion`.
- Other interactions use radio buttons with `:has()` or native popovers, so they work without JavaScript.
- Design at 360px and 1280px. Keep a page under 300 KB before video.

## Content

- No invented clients, quotes, credentials, prices or dates. Unconfirmed facts stay empty in
  `lib/content/` and off the page.
- The customer reply in the scroll story is invented to show the method. Never present it as a
  real client or quote.
- In the story only the reply moves: its words glide to a new layout once per step (GSAP Flip),
  never dragged by the scroll. Everything around it stays put.
- Say "3 minutes a day", never "3 videos a day".
