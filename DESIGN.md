# V3 design system (website)

Tokens live in `app/globals.css`; shared pieces in `components/ui/`. The challenge app keeps its own
design system. Source: `brand/The V3 Company Profile.pdf` in the app's repository.

## Company pages

The readers are HR and learning leads, executives and busy professionals: less playful than the
challenge app, no less inventive. Their wrapper carries `data-site`, which sets these colours in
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

## Buttons

`ButtonLink` is a "key": the face presses down onto a fixed edge. `primary` (orange) is the main
action, `light` (near-black on company pages) is secondary.
