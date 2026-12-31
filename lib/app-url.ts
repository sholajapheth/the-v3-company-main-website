// Sign-up and sign-in live in the streaks app, a separate deployment.
// NEXT_PUBLIC_CHALLENGE_APP_URL is its address, without a trailing slash. See .env.example.
const base = process.env.NEXT_PUBLIC_CHALLENGE_APP_URL ?? "";

export const signUpUrl = `${base}/sign-up`;
export const signInUrl = `${base}/sign-in`;
export const privacyUrl = `${base}/privacy`;
export const termsUrl = `${base}/terms`;
