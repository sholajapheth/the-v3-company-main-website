import type { NextConfig } from "next";
import { challengeUrl } from "./lib/app-url";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // The challenge page now lives in the app; old links to it are sent there.
  redirects: async () => [{ source: "/challenge", destination: challengeUrl, permanent: false }],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
