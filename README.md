# The V3 Company website

The marketing site for the January challenge. Sign-up, sign-in and the daily streaks live in the
separate app.

## Running it

```bash
pnpm install
cp .env.example .env.local   # then set the app's address
pnpm dev
```

Set `NEXT_PUBLIC_APP_URL` in the hosting project too: without it, Start and Sign in lead to
missing pages.

Design notes are in `DESIGN.md`. Say "3 minutes a day", never "3 videos a day".
