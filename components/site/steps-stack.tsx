"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState, useSyncExternalStore } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * Not on any page at the moment.
 *
 * The steps as a pile of flat panels. The section holds still, and scrolling to
 * the next step brings its panel in from the right to land a little further along
 * than the last, whose number and name stay showing down the left. A panel moves
 * once, at its own pace; it is not tied to the scroll position.
 *
 * Without JavaScript, with reduced motion, or on a very short screen, the panels
 * simply read down the page.
 */

// Too short a screen can't hold the whole pile, so nothing is pinned there.
const QUERY = "(prefers-reduced-motion: no-preference) and (min-height: 560px)";

// "Our Approach to Client Engagement" in the company profile.
export const STEPS = [
  { title: "Understand", body: "Your goals, audience, challenges and the outcomes you want." },
  { title: "Assess", body: "Interviews, observation and exercises set a baseline." },
  { title: "Design", body: "A programme fitted to your people, sector and objectives." },
  { title: "Practise", body: "Instruction, role-play, simulations and coached practice." },
  { title: "Evaluate", body: "Performance reviewed against the agreed objectives." },
  { title: "Reinforce", body: "Recommendations and follow-up so the skill sticks." },
];

const subscribe = (changed: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", changed);
  return () => media.removeEventListener("change", changed);
};

export function StepsStack({ heading, steps }: { heading: React.ReactNode; steps: { title: string; body: string }[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const pinned = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );

  useGSAP(
    () => {
      if (!pinned) return;
      const update = (self: ScrollTrigger) => setStep(Math.min(steps.length - 1, Math.floor(self.progress * steps.length)));
      ScrollTrigger.create({ trigger: root.current, start: "top top", end: "bottom bottom", onUpdate: update, onRefresh: update });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [pinned], revertOnUpdate: true },
  );

  return (
    <div ref={root} className={pinned ? "relative h-[420svh]" : "py-20 lg:py-32"}>
      <div className={pinned ? "sticky top-0 flex h-svh flex-col justify-center overflow-clip" : ""}>
        <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-10">
          {heading}
          {/* --dx is how much of each panel shows once the next has landed, --w how wide a panel is. */}
          <ol
            className={`mx-auto mt-8 [--dx:1.5rem] lg:[--dx:3.5rem] xl:[--dx:4.5rem] ${
              pinned
                ? "relative h-[min(24rem,calc(100svh-13rem))] w-[calc(var(--w)+5*var(--dx))] max-w-full [--w:min(20rem,calc(100vw-2.5rem-5*var(--dx)))] lg:mt-12 lg:h-[min(32rem,calc(100svh-13rem))] lg:[--w:20rem] xl:[--w:23rem]"
                : "grid gap-3 lg:mt-12"
            }`}
          >
            {steps.map((item, i) => {
              const covered = pinned && i < step;
              const waiting = pinned && i > step;
              return (
                <li
                  key={item.title}
                  style={pinned ? { left: `calc(${i} * var(--dx))`, translate: waiting ? "100vw" : "0" } : undefined}
                  className={`flex overflow-hidden rounded-xl transition-[translate,background-color] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                    pinned ? "absolute inset-y-0 w-[var(--w)] shadow-[-6px_0_18px_-6px_rgb(20_20_20/0.18)]" : ""
                  } ${pinned && !covered ? "bg-[#e3d9cb]" : "bg-[#f1ece4]"}`}
                >
                  {/* The strip that stays showing. */}
                  <div aria-hidden className={`flex shrink-0 flex-col items-center justify-between py-4 lg:py-6 ${pinned ? "w-[var(--dx)]" : "w-12 lg:w-24"}`}>
                    <span className="text-base font-semibold tabular-nums lg:text-3xl">{i + 1}</span>
                    {pinned && (
                      <span className={`rotate-180 text-sm font-bold tracking-[-0.01em] transition-opacity duration-500 [writing-mode:vertical-rl] lg:text-2xl ${covered ? "opacity-100 delay-200" : "opacity-0"}`}>
                        {item.title}
                      </span>
                    )}
                  </div>
                  <div className={`flex min-w-0 flex-1 flex-col justify-end gap-3 py-4 pr-3 lg:gap-5 lg:py-8 lg:pr-6 ${pinned ? "pl-2 lg:pl-3" : "pl-1"}`}>
                    <h3 className="text-[min(1.75rem,7vw)] font-semibold leading-[0.9] tracking-[-0.05em] lg:text-[2.5rem] xl:text-5xl">{item.title}</h3>
                    <p className="max-w-[30ch] text-base font-medium leading-snug lg:text-xl">{item.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
