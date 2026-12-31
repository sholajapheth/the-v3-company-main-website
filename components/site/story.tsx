"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";

gsap.registerPlugin(useGSAP, Flip, ScrollTrigger);

/*
 * One reply, improved by each V as you scroll. The reply is made up to show the
 * method; it is not a real client or a quote.
 *
 * The reply's layout shows what each V adds. Verbal is one paragraph, Vocal
 * splits it into sentences with pauses, and Visual opens room for the cues. The
 * words glide to their new places (GSAP Flip) once per step, never tied to the
 * scroll position. Everything around the reply stays where it is.
 *
 * Without JavaScript, or with reduced motion, `step` stays null: nothing is
 * pinned and the whole thing reads down the page.
 */

// One card per stretch of the scroll: the reply as first said, then each V.
const CARDS = [
  { name: "Start", title: "As said" },
  { name: "Verbal", title: "Words" },
  { name: "Vocal", title: "Voice" },
  { name: "Visual", title: "Body" },
];

// What happens at each step: the opening, Verbal, Vocal, Visual, the ending.
const STEPS = [
  { title: "A customer wants to leave.", rest: "What’s wrong with this?", tips: ["It rambles", "It blames", "It offers nothing"] },
  { title: "Say what happened", rest: "and what you’ll do.", tips: ["Apologise once", "Name the problem", "Give a time"] },
  { title: "Slow down", rest: "and stress what matters.", tips: ["Pause after sorry", "Drop your pace", "Stress “today”"] },
  { title: "Look at them", rest: "and stay still.", tips: ["Eyes up", "Face them", "Rest your hands"] },
  { title: "Same problem.", rest: "A far better answer.", tips: [] },
];

/* The layout on show: 0 the ramble, 1 a paragraph, 2 with pauses, 3 with cues. */
const levelAt = (step: number | null) => (step === null ? 3 : Math.min(step, 3));

const SENTENCES = [
  { cue: "eyes up", text: "I’m sorry." },
  { cue: "face them", text: "We charged you twice." },
  { cue: "hands still", text: "It will be reversed today." },
];

/* Something you hear is a round pill; something you see is a squarer tag. */
const BADGE = "inline-block whitespace-nowrap bg-[#fafaf8] px-[0.85em] py-[0.5em] align-middle font-mono text-[clamp(0.75rem,0.3em,1.0625rem)] font-bold uppercase leading-none tracking-wide text-foreground";

/*
 * The improved reply at one level. The `ghost` is an unseen copy at the fullest
 * level, which holds the space on a laptop so that nothing around it shifts. A
 * phone takes only the height each step needs.
 */
function Reply({ level, ghost = false }: { level: number; ghost?: boolean }) {
  const word = ghost ? {} : { "data-word": true };
  const extra = (n: number) => (ghost ? {} : { "data-extra": n });

  return (
    <p>
      {SENTENCES.map((sentence) => {
        const words = sentence.text.split(" ");
        return (
          <span key={sentence.cue} className={level > 1 ? "mt-3 block first:mt-0 lg:mt-5" : "inline"}>
            {level > 2 && (
              <span {...extra(3)} className="mb-[0.08em] flex">
                <span className={`${BADGE} rounded`}>{sentence.cue}</span>
              </span>
            )}
            {/* The pause stays on the same line as the word it follows. */}
            {words.map((w, i) => (
              <span key={w} className={i === words.length - 1 ? "whitespace-nowrap" : ""}>
                <span {...word} className="inline-block">
                  {w === "today." ? (
                    // The full stop takes the colour too, but not the underline or the extra size.
                    <span className={level > 1 ? "text-accent" : ""}>
                      <span className={level > 1 ? "text-[1.2em] underline decoration-accent decoration-[0.1em] underline-offset-[0.18em]" : ""}>today</span>.
                    </span>
                  ) : (
                    w
                  )}
                </span>
                {i < words.length - 1 ? (
                  " "
                ) : (
                  level > 1 && (
                    <>
                      {"\u00a0"}
                      <span {...word} {...extra(2)} className="inline-block">
                        <span className={`${BADGE} rounded-full`}>pause</span>
                      </span>
                    </>
                  )
                )}
              </span>
            ))}
            {" "}
          </span>
        );
      })}
    </p>
  );
}

/* One pace for everything that moves. It starts at once and settles gently. */
const GLIDE = { duration: 0.55, ease: "sine.out" };
/* On a phone, whichever has to make way starts this much before the other. */
const LEAD = 0.07;

// Where each step starts, as a share of the scroll, and where the last one ends.
const STARTS = [0, 0.18, 0.42, 0.66, 0.9, 1];

export function Story() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<number | null>(null);
  const scroll = useRef<ScrollTrigger>(null);
  // Where the words were just before the layout changes, and the level on screen.
  const before = useRef<Flip.FlipState>(null);
  const shown = useRef<number>(null);
  const belowTop = useRef(0);

  useGSAP(
    () => {
      // The page warms while the scene fills the screen (see globals.css).
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 60%",
        end: "bottom 40%",
        onToggle: (self) => root.current!.toggleAttribute("data-lit", self.isActive),
      });
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const bars = gsap.utils.toArray<HTMLElement>("[data-bar]", root.current);
        const update = (progress: number) => {
          const next = STARTS.slice(0, -1).findLastIndex((start) => progress >= start);
          const level = levelAt(next);
          if (shown.current !== null && shown.current !== level) {
            before.current = Flip.getState(root.current!.querySelectorAll("[data-word]"));
            const below = root.current!.querySelector<HTMLElement>("[data-glide]")!;
            belowTop.current = below.offsetTop + Number(gsap.getProperty(below, "y"));
          }
          shown.current = level;
          setStep(next);
          // Each card's bar fills across its own stretch of the scroll.
          bars.forEach((bar, i) => {
            const fill = (progress - STARTS[i]) / (STARTS[i + 1] - STARTS[i]);
            gsap.set(bar, { scaleY: gsap.utils.clamp(0, 1, fill) });
          });
        };

        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => update(self.progress),
          onRefresh: (self) => update(self.progress),
        });
        scroll.current = trigger;
        update(trigger.progress);

        return () => {
          shown.current = null;
          setStep(null);
        };
      });

      return () => root.current?.removeAttribute("data-lit");
    },
    { scope: root },
  );

  const pinned = step !== null;
  // Pinning makes the section taller, so its start and end are measured again.
  useEffect(() => {
    if (pinned) ScrollTrigger.refresh();
  }, [pinned]);

  // Scrolls to halfway through a card's stretch, where its change is on show and its bar half full.
  const goTo = (n: number) => {
    const trigger = scroll.current;
    if (!trigger) return;
    const progress = (STARTS[n] + STARTS[n + 1]) / 2;
    window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start), behavior: "smooth" });
  };

  const level = levelAt(step);
  const from = useRef(level);
  // The new layout is in place. The reply and the text below it move together: for
  // more room the text below leads by a moment, for less the reply does.
  useLayoutEffect(() => {
    const previous = from.current;
    from.current = level;
    const state = before.current;
    before.current = null;
    if (!state) return;
    const find = (selector: string) => root.current!.querySelectorAll<HTMLElement>(selector);
    const [below] = find("[data-glide]");
    // Nothing sits below the reply on a laptop, so this is 0 there.
    const shift = below.offsetTop - belowTop.current;
    const wait = shift > 1 ? LEAD : 0;

    gsap.killTweensOf(below);
    if (shift) gsap.fromTo(below, { y: -shift }, { y: 0, ...GLIDE, delay: shift < 0 ? LEAD : 0 });

    const words = find("[data-word]");
    Flip.killFlipsOf(words);
    Flip.from(state, { targets: words, scale: true, ...GLIDE, delay: wait });

    // The ramble and the reply trade places.
    if (previous === 0 || level === 0) {
      const [ramble] = find("[data-ramble]");
      const [reply] = find("[data-reply]");
      const [leaving, coming] = level === 0 ? [reply, ramble] : [ramble, reply];
      gsap.killTweensOf([ramble, reply]);
      gsap.fromTo(leaving, { opacity: 1 }, { opacity: 0, duration: 0.15, clearProps: "opacity" });
      gsap.fromTo(coming, { opacity: 0 }, { opacity: 1, duration: 0.25, delay: wait, clearProps: "opacity" });
    }
    // Pauses fade in once the words have moved apart.
    if (previous < 2 && level >= 2) {
      gsap.fromTo(find('[data-extra="2"]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, delay: wait + 0.15, stagger: 0.04 });
    }
    // Visual cues pop into the room made for them.
    if (previous < 3 && level === 3) {
      gsap.fromTo(find('[data-extra="3"] > *'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, transformOrigin: "0% 100%", duration: 0.35, delay: wait + 0.15, stagger: 0.06, ease: "back.out(2.5)" });
    }
  }, [level]);

  // True once the scroll has got to step n; always true when nothing is pinned.
  const reached = (n: number) => step === null || step >= n;
  const show = (on: boolean) => `transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`;
  // Things that replace each other share one grid cell while pinned.
  const share = pinned ? "[grid-area:1/1]" : "";

  return (
    <div ref={root} className={`relative ${pinned ? "h-[460svh]" : ""}`}>
      <div
        className={`mx-auto grid w-full max-w-[90rem] content-start gap-4 px-3 pt-[min(2rem,4svh)] lg:content-center lg:pt-0 sm:px-5 lg:grid-cols-[18rem_minmax(0,1fr)_17rem] lg:items-start lg:gap-8 lg:px-8 ${pinned ? "sticky top-0 h-svh overflow-hidden" : ""}`}
      >
        <ol className="flex min-h-[calc(6.25rem+8*min(0.875rem,1.3svh))] flex-col gap-1 mb-[clamp(0.75rem,calc(20svh-7.25rem),1.5rem)] lg:mb-0 lg:min-h-0 lg:gap-2">
          {CARDS.map((card, i) => {
            const active = step === i;
            return (
              <li key={card.name} className="grid">
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  disabled={!pinned}
                  aria-current={active ? "step" : undefined}
                  className={`flex gap-2.5 rounded-xl px-4 py-[min(0.875rem,1.3svh)] text-left lg:gap-4 transition-colors duration-300 enabled:cursor-pointer lg:p-5 ${active ? "bg-accent text-white" : "bg-[#fafaf8] text-muted enabled:hover:bg-white enabled:hover:text-foreground"}`}
                >
                  <span aria-hidden className={`w-[3px] shrink-0 lg:w-1 overflow-hidden rounded-full bg-current/20 ${pinned ? "" : "hidden"}`}>
                    <span data-bar className={`block h-full origin-top scale-y-0 ${active ? "bg-white" : "bg-accent"}`} />
                  </span>
                  <span className="min-w-0">
                    <span className="label block text-[0.6875rem]! lg:text-xs!">{card.name}</span>
                    {/* The title opens out only on the active card (and on every card when nothing is pinned). */}
                    <span className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${active || !pinned ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <span className="overflow-hidden">
                        <span className="block whitespace-nowrap pt-1 text-base font-semibold leading-tight tracking-[-0.02em] lg:pt-2 lg:text-2xl">{card.title}</span>
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="flex min-w-0 flex-col px-1 text-left lg:pl-6">
          {/* A quote mark, to show that what follows is said aloud. */}
          <svg aria-hidden viewBox="0 0 32 24" className="mb-[min(1.25rem,2.5svh)] h-5 w-auto shrink-0 self-start fill-accent lg:mb-10 lg:h-10">
            <path d="M0 24V13C0 5.500 4 1 12 0v5C8 6 6 8.500 6 12h6v12zm20 0V13c0-7.500 4-12 12-13v5c-4 1-6 3.500-6 7h6v12z" />
          </svg>
          <div className="relative grid w-full text-[min(9.2vw,2.75rem,4.2svh)] font-semibold leading-[1.08] tracking-[-0.04em] sm:text-[min(3.5rem,5.4svh)] lg:text-[min(4.5rem,7.2svh,5vw)]">
            <p data-ramble className={`${share} self-start max-w-[15ch] ${step !== null && step > 0 ? "max-lg:absolute max-lg:inset-x-0 max-lg:top-0" : ""} ${reached(1) ? "line-through decoration-accent decoration-[0.08em]" : ""} ${!pinned || step === 0 ? "opacity-100" : "opacity-0"}`}>
              Um, sorry about that, it’s actually the system, there’s nothing I could have done.
            </p>
            <div data-reply className={`${share} ${pinned ? "" : "mt-8"} ${reached(1) ? "opacity-100" : "opacity-0"}`}>
              <Reply level={level} />
            </div>
            {pinned && (
              <div aria-hidden className={`${share} invisible max-lg:hidden`}>
                <Reply level={3} ghost />
              </div>
            )}
          </div>
        </div>

        <div data-glide className="mt-[clamp(0.25rem,calc(10svh-3.5rem),1.5rem)] grid content-center px-1 text-left lg:mt-0 lg:self-center lg:px-0">
          {STEPS.map((s, i) => (
            <div key={s.title} className={`${share} ${pinned ? "" : "mt-8"} ${show(!pinned || step === i)}`}>
              <h2 className="text-balance text-xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-3xl lg:text-4xl">
                {s.title} <span className="text-muted">{s.rest}</span>
              </h2>
              <ul className="mt-3 grid gap-1 lg:mt-6 lg:gap-2">
                {s.tips.map((tip) => (
                  <li key={tip} className="flex items-center rounded-lg bg-[#e8e6e1] px-4 py-[min(0.625rem,1.1svh)] text-xs font-bold leading-tight sm:text-sm lg:px-4 lg:py-3 lg:text-base">
                    {tip}
                  </li>
                ))}
              </ul>
              {/* The button belongs to the last step, and its space is held in every step's cell. */}
              {i === STEPS.length - 1 && (
                <ButtonLink href="/training" variant="light" className={`mt-4 lg:mt-6 ${pinned && !reached(4) ? "invisible" : ""}`}>
                  Request a programme
                </ButtonLink>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
