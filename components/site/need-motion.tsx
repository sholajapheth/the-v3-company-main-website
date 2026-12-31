"use client";

import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef } from "react";

gsap.registerPlugin(SplitText);

/*
 * When another need is chosen, the old lines slide up out of view and the new
 * ones slide up into place. CSS already decides which panel shows, so without
 * JavaScript, or with reduced motion, the panels simply swap.
 */
export function NeedMotion({ initial, children }: { initial: string; children: React.ReactNode }) {
  const current = useRef(initial);
  const running = useRef<gsap.core.Timeline>(null);

  const root = useRef<HTMLDivElement>(null);
  useEffect(() => () => void running.current?.progress(1), []);

  // The page turns white once this section reaches up the screen (see globals.css).
  useEffect(() => {
    const element = root.current!;
    const observer = new IntersectionObserver(([entry]) => element.toggleAttribute("data-white", entry.isIntersecting), {
      rootMargin: "0px 0px -40% 0px",
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.removeAttribute("data-white");
    };
  }, []);

  const change = (event: React.ChangeEvent<HTMLDivElement>) => {
    const root = event.currentTarget;
    const next = (event.target as unknown as HTMLInputElement).value;
    const previous = current.current;
    current.current = next;
    // Finish a change that is still under way before starting another.
    running.current?.progress(1);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const box = root.querySelector<HTMLElement>("[data-panels]")!;
    const leaving = box.querySelector<HTMLElement>(`[data-need="${previous}"]`)!;
    const coming = box.querySelector<HTMLElement>(`[data-need="${next}"]`)!;
    // Keep the old panel on show, laid over the new one, while it leaves.
    gsap.set(leaving, { display: "block", position: "absolute", top: 0, left: 0, right: 0, pointerEvents: "none" });
    leaving.dataset.leaving = "";

    const splits: SplitText[] = [];
    const parts = (panel: HTMLElement) =>
      Array.from(panel.querySelectorAll<HTMLElement>("[data-line], [data-rise]")).flatMap((element) => {
        if (element.hasAttribute("data-rise")) return [element];
        // Some lines are only for one screen size; leave out those not on show.
        if (!element.getClientRects().length) return [];
        const split = SplitText.create(element, { type: "lines", mask: "lines", linesClass: "need-line" });
        splits.push(split);
        return split.lines as HTMLElement[];
      });
    const out = parts(leaving);
    const into = parts(coming);

    running.current = gsap
      .timeline({
        onComplete: () => {
          splits.forEach((split) => split.revert());
          gsap.set([leaving, box, ...coming.querySelectorAll("[data-rise]"), ...leaving.querySelectorAll("[data-rise]")], { clearProps: "all" });
          delete leaving.dataset.leaving;
        },
      })
      /*
       * One continuous roll: the old lines speed up as they leave, and the new ones
       * arrive at about that speed and ease to a stop. They never overlap.
       */
      .to(out, { yPercent: -110, duration: 0.32, ease: "power2.in", stagger: { amount: 0.08 } }, 0)
      .fromTo(into, { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: "power4.out", stagger: { amount: 0.16 } }, 0.38)
      .fromTo(box, { height: leaving.offsetHeight, overflow: "hidden" }, { height: coming.offsetHeight, duration: 0.8, ease: "power2.inOut" }, 0.1);
  };

  return (
    <div ref={root} onChange={change}>
      {children}
    </div>
  );
}
