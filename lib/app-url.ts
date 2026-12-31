// The 90-day challenge, with its landing page and sign-up, is a separate app and deployment.
// NEXT_PUBLIC_CHALLENGE_APP_URL is its address, without a trailing slash. See .env.example.
const base = process.env.NEXT_PUBLIC_CHALLENGE_APP_URL ?? "";

export const challengeUrl = `${base}/`;
export const signUpUrl = `${base}/sign-up`;
export const privacyUrl = `${base}/privacy`;
export const termsUrl = `${base}/terms`;

/** A full web address is another app or site, so it opens in a new tab. */
export const newTab = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener" } : {});
