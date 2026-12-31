"use client";

import { useState } from "react";

const ease = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/*
 * Questions that open one at a time, each answer sliding open below its own.
 * Without JavaScript every answer is shown.
 */
export function Faqs({ items }: { items: { question: string; answer: React.ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul>
      <noscript>
        <style>{`[data-answer]{grid-template-rows:1fr!important;visibility:visible!important}`}</style>
      </noscript>
      {items.map((item, i) => {
        const shown = open === i;
        return (
          <li key={item.question} className="border-b border-border">
            <h3>
              <button
                type="button"
                id={`question-${i}`}
                aria-expanded={shown}
                aria-controls={`answer-${i}`}
                onClick={() => setOpen(shown ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-xl font-semibold leading-tight tracking-[-0.02em] lg:py-8 lg:text-3xl"
              >
                {item.question}
                {/* A plus, which turns into a cross while its answer is open. */}
                {/* Icon from Rivet Icons by Indiana University: https://github.com/indiana-university/rivet-icons/blob/develop/LICENSE */}
                <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-[#e8e6e1] lg:size-8">
                  <svg viewBox="0 0 16 16" className={`size-2.5 fill-current transition-[rotate] lg:size-3 ${ease} ${shown ? "rotate-45" : ""}`}>
                    <path d="M7 7V.5h2V7h6.5v2H9v6.5H7V9H.5V7z" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              data-answer
              id={`answer-${i}`}
              role="region"
              aria-labelledby={`question-${i}`}
              className={`grid transition-[grid-template-rows,visibility] ${ease} ${shown ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className="max-w-2xl pb-6 font-medium text-muted lg:pb-8 lg:text-xl">{item.answer}</div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
