# The V3 Company website

The marketing site for the January challenge: three minutes a day on how you speak, sound and
show up. It is a single page at `/challenge`, and `/`
temporarily redirects there. Sign-up, sign-in and the daily streaks live in a separate app.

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
| `NEXT_PUBLIC_APP_URL` | Address of the streaks app, without a trailing slash |

The Start and Sign in buttons link to `/sign-up` and `/sign-in` at that address. The example value
is `http://localhost:3000`, which is also the default port for this site. To run both locally,
start the app first so that it takes port 3000.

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
| `app/` | The challenge page, layout, global styles and favicon |
| `components/ui/` | Shared pieces of the page |
| `lib/` | Links to the streaks app |
| `public/brand/` | Logo and founder images ([notes](docs/brand.md)) |
| `public/fonts/` | The Switzer font |

## Deploying

Set `NEXT_PUBLIC_APP_URL` in the hosting project before building. The value is fixed at build
time, so rebuild after changing it. Without it, Start and Sign in lead to missing pages.

## Design and copy

Read [DESIGN.md](DESIGN.md) before changing how the site looks or reads. In particular, say
"3 minutes a day", never "3 videos a day".
