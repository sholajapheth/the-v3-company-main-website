import Link from "next/link";
import { newTab } from "@/lib/app-url";

// A "key": the link never moves. It holds a fixed edge, and a face that presses down onto it.
const base =
  "group relative inline-flex rounded-md outline-neutral-900";

const faceBase =
  "relative flex w-full items-center justify-center overflow-hidden rounded-md font-mono font-bold uppercase tracking-wide transition-[translate,filter] duration-100 group-hover:brightness-110 motion-reduce:transition-none";

// On hover the label rolls up out of the button and a copy rolls in from below, as on the home page's choices.
const roll = "flex items-center justify-center transition-[translate] duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";

const variants = {
  /** The accent colour means "tap here" — use it for the one main action on a screen. */
  primary: "bg-accent text-(--on-accent)",
  /** Secondary actions: white on dark, near-black on light. */
  light: "bg-(--key) text-(--key-text)",
};

const edges = {
  primary: "[--edge:#a9481a]",
  light: "[--edge:var(--key-edge)]",
};

const sizes = {
  md: "min-h-12 px-8 text-sm",
  /** For the header. With the edge below it, the tap target is 40px tall. */
  sm: "h-9 px-4 text-[0.8125rem]",
  /** One giant call to action. */
  huge: "min-h-36 rounded-2xl! px-10 text-6xl sm:min-h-56 sm:text-8xl",
};

/** How far the face sits above its edge, and so how far it presses down. */
const depths = {
  md: { room: "pb-1", edge: "top-1", press: "group-active:translate-y-1" },
  sm: { room: "pb-1", edge: "top-1", press: "group-active:translate-y-1" },
  huge: { room: "pb-3", edge: "top-3 rounded-2xl!", press: "group-active:translate-y-3" },
};

type Style = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  children: React.ReactNode;
};

/** The edge and face that make up the key. */
function Key({ variant = "primary", size = "md", children }: Style) {
  return (
    <>
      <span aria-hidden className={`absolute inset-x-0 bottom-0 rounded-md bg-(--edge) ${depths[size].edge} ${edges[variant]}`} />
      <span className={`${faceBase} ${variants[variant]} ${sizes[size]} ${depths[size].press}`}>
        {/* Each label fills the face's height, so the button's own edges cut it off. */}
        <span className={`self-stretch group-hover:-translate-y-full motion-reduce:group-hover:translate-y-0 ${roll}`}>{children}</span>
        <span aria-hidden className={`absolute inset-0 translate-y-full group-hover:translate-y-0 motion-reduce:hidden ${roll}`}>
          {children}
        </span>
      </span>
    </>
  );
}

export function ButtonLink({
  href,
  className = "",
  ...style
}: Style & { href: string; className?: string }) {
  return (
    <Link href={href} {...newTab(href)} className={`${base} ${depths[style.size ?? "md"].room} ${className}`}>
      <Key {...style} />
    </Link>
  );
}
