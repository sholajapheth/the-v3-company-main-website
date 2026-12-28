"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { signInUrl } from "@/lib/app-url";

/*
 * A Sign in button that appears at the bottom right once half the hero has gone,
 * and goes again once the closing Start section (#start) is on screen.
 */
export function FloatingSignIn() {
  const [pastHero, setPastHero] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const shown = pastHero && !atEnd;

  useEffect(() => {
    const hero = document.querySelector("main");
    const end = document.getElementById("start");
    if (!hero || !end) return;
    // The negative margin counts the hero as gone once its end passes mid-screen.
    const heroWatch = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
      rootMargin: "-50% 0px 0px 0px",
    });
    // The very tall top margin keeps the end section "in view" after scrolling beyond it.
    const endWatch = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting), {
      rootMargin: "100000px 0px 0px 0px",
    });
    heroWatch.observe(hero);
    endWatch.observe(end);
    return () => {
      heroWatch.disconnect();
      endWatch.disconnect();
    };
  }, []);

  return (
    // Dark-theme colours: a white button shows on both the light and the dark parts.
    <div
      data-theme="dark"
      className={`fixed bottom-4 right-4 z-50 rounded-md shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-[opacity,translate,visibility] duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:bottom-6 sm:right-6 ${
        shown ? "visible translate-y-0 opacity-100" : "invisible translate-y-6 opacity-0"
      }`}
    >
      <ButtonLink href={signInUrl} variant="light">
        Sign in
      </ButtonLink>
    </div>
  );
}
