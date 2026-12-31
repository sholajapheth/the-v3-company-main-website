"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { challengeUrl, newTab } from "@/lib/app-url";

/*
 * The two bars of the hamburger. Opening, they meet in the middle and then turn
 * into a cross; closing, they straighten first and then part.
 */
const bar = (open: boolean) =>
  `absolute left-1/2 top-1/2 -ml-2.5 -mt-px h-0.5 w-5 rounded-full bg-current duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none [transition-property:translate,rotate] ${
    open ? "[transition-delay:0ms,180ms]" : "[transition-delay:180ms,0ms]"
  }`;

// The same three needs as the home page's "I'm here for", so visitors pick by need.
const GROUPS = [
  { need: "My team", links: [{ href: "/training", label: "Training" }] },
  { need: "Myself", links: [{ href: challengeUrl, label: "Challenge" }, { href: "/devotional", label: "Devotional" }] },
  { need: "My event", links: [{ href: "/speaking", label: "Speaking" }] },
];
const MORE = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/* The phone menu: a sheet that grows out of the button until it fills the screen. */
export function Menu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  // Pages are kept alive between visits, so close the menu when a link is taken.
  const close = () => setOpen(false);
  // A link to the page already on show goes nowhere, so go to its top instead.
  const go = (href: string) => {
    close();
    if (href === window.location.pathname) window.scrollTo(0, 0);
  };
  // Each block slides up into place, one after the other, once the sheet is growing.
  const rise = (i: number) => ({ transitionDelay: open ? `${180 + i * 60}ms` : "0ms" });
  const risen = `transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${open ? "" : "translate-y-full"}`;

  useEffect(() => {
    if (!open) return;
    // While the sheet is up, the page behind it can't be scrolled or tabbed into.
    const behind = document.querySelectorAll<HTMLElement>("[data-site] > main, [data-site] > footer");
    behind.forEach((element) => (element.inert = true));
    document.documentElement.style.overflow = "hidden";

    const key = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia("(width >= 64rem)");
    const widened = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", key);
    // The logo sits above the sheet; following it should close the menu too.
    const logo = document.querySelector("header > a");
    const shut = () => setOpen(false);
    logo?.addEventListener("click", shut);
    wide.addEventListener("change", widened);

    return () => {
      behind.forEach((element) => (element.inert = false));
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", key);
      logo?.removeEventListener("click", shut);
      wide.removeEventListener("change", widened);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        data-menu-button
        className="relative z-10 block size-10 cursor-pointer rounded-lg border border-foreground/20 bg-foreground/5"
      >
        <div className={`${bar(open)} ${open ? "rotate-45" : "-translate-y-1"}`} />
        <div className={`${bar(open)} ${open ? "-rotate-45" : "translate-y-1"}`} />
      </button>

      {/* Closed, the sheet is clipped to exactly the button: 40px square, centred in the h-16 header. */}
      <div
        id="menu"
        className={`absolute inset-x-0 top-0 flex h-dvh flex-col overflow-y-auto bg-[#fbf9f1] px-5 pb-6 pt-20 duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none sm:px-10 [transition-property:clip-path,visibility] ${
          open
            ? "visible [clip-path:inset(0_0_0_0_round_0px)]"
            : "invisible [clip-path:inset(12px_20px_calc(100%-52px)_calc(100%-60px)_round_8px)] sm:[clip-path:inset(12px_40px_calc(100%-52px)_calc(100%-80px)_round_8px)]"
        }`}
      >
        <nav aria-label="Main" className="flex flex-1 flex-col">
          <ul>
            {GROUPS.map((group, i) => (
              <li key={group.need} className="overflow-hidden border-b border-foreground/15">
                <div style={rise(i)} className={`py-4 ${risen}`}>
                  <p className="inline-block rounded-full bg-[#e8e6e1] px-3 py-1 text-sm font-medium">{group.need}</p>
                  <ul className="mt-2">
                    {group.links.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} {...newTab(item.href)} onClick={close} className="block py-1.5 text-3xl font-semibold tracking-[-0.03em]">
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-auto overflow-hidden pt-6">
            <div style={rise(GROUPS.length)} className={risen}>
              <ul className="flex gap-8">
                {MORE.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={() => go(item.href)} className="block py-3 text-xl font-semibold tracking-[-0.02em]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div onClick={close} className="mt-3">
                <ButtonLink href="/training" className="w-full">
                  Train your team
                </ButtonLink>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
