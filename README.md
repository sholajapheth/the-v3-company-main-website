# The V3 Company website

The website of The V3 Company, a communication training company. The 90-day challenge, its landing
page, sign-up and daily streaks live in a separate app, which this site links to.

Built with Next.js 16, React 19, Tailwind CSS 4 and TypeScript.

## Getting started

You need Node.js 20.9 or later and pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Then open the address that `pnpm dev` prints.

## Configuration

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_CHALLENGE_APP_URL` | Address of the challenge app, without a trailing slash |

Challenge links go to that address, and "Join the challenge" goes to `/sign-up` there. The footer links to
`/privacy` and `/terms` there. `/challenge`
on this site redirects to it.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Start the development server |
| `pnpm build` | Make a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |

## Project layout

| Path | Contents |
|---|---|
| `app/(site)/` | The company pages |
| `app/` | Root layout, global styles and icons |
| `components/site/` | Pieces of the company pages |
| `components/ui/` | The shared button |
| `lib/` | Links to the challenge app, and site facts in `lib/content/` |
| `public/brand/` | Logo and founder images ([notes](docs/brand.md)) |
| `public/fonts/` | The Switzer font |

## Deploying

Set `NEXT_PUBLIC_CHALLENGE_APP_URL` in the hosting project before building. The value is fixed at build
time, so rebuild after changing it. Without it, challenge links lead back to this site.

## Design and copy

Read [DESIGN.md](DESIGN.md) before changing how the site looks or reads.
