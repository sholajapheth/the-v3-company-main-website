/** The three ways you communicate. Each colour is for tags only, never buttons. */
export const PILLARS = {
  V1: { name: "Verbal", badge: "bg-verbal" },
  V2: { name: "Vocal", badge: "bg-vocal" },
  V3: { name: "Visual", badge: "bg-visual" },
} as const;

export type PillarCode = keyof typeof PILLARS;
