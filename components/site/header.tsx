import Image from "next/image";
import Link from "next/link";
import { signInUrl } from "@/lib/app-url";
import { NAV } from "./nav";

/* No orange here: each page keeps it for its own main button. */
export function Header() {
  return (
    <header className="mx-auto flex h-20 w-full max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-10 lg:h-24">
      <Link href="/" className="flex min-h-11 items-center">
        <Image src="/brand/logo-full.png" alt="The V3 Company, home" width={480} height={244} preload className="h-10 w-auto lg:h-12" />
      </Link>
      <nav aria-label="Main" className="hidden lg:block">
        <ul className="flex gap-1">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="block rounded-full px-4 py-2 font-medium hover:bg-foreground/5">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link href={signInUrl} className="hidden rounded-full border border-border px-4 py-2 font-medium hover:bg-foreground/5 lg:block">
        Sign in
      </Link>
    </header>
  );
}
