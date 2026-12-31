import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { newTab } from "@/lib/app-url";
import { Menu } from "./menu";
import { NAV } from "./nav";

/* No orange here: each page keeps it for its own main button. */
export function Header() {
  return (
    <header className="mx-auto flex h-16 w-full max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-10 lg:grid lg:h-24 lg:grid-cols-[1fr_auto_1fr]">
      <Link href="/" className="relative z-10 flex min-h-11 items-center lg:justify-self-start">
        <Image src="/brand/logo-full.png" alt="The V3 Company, home" width={480} height={244} preload sizes="96px" className="h-9 w-auto lg:h-12" />
      </Link>
      <nav aria-label="Main" className="hidden lg:block">
        <ul className="flex gap-1">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} {...newTab(item.href)} className="group relative block rounded-full px-4 py-2 font-medium">
                {/* A background of its own, which grows out from the middle of the link. */}
                <span aria-hidden className="absolute inset-0 scale-0 rounded-full bg-foreground/5 transition-[scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none" />
                <span className="relative">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="hidden lg:block lg:justify-self-end">
        <ButtonLink href="/contact" variant="light" size="sm">
          Contact us
        </ButtonLink>
      </div>
      <Menu />
    </header>
  );
}
