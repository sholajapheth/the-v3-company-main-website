import { ButtonLink } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { signInUrl } from "@/lib/app-url";

export function SiteHeader() {
  return (
    <header className="relative z-50 mx-auto my-3 flex h-16 w-[calc(100%-1.5rem)] items-center justify-between px-2.5 sm:my-6 sm:w-[calc(100%-3rem)]">
      <Link href="/">
        <Image src="/brand/logo-full.png" alt="The V3 Company" width={480} height={244} preload className="h-9 w-auto sm:h-12" />
      </Link>
      <ButtonLink href={signInUrl} variant="light" size="sm">
        Sign in
      </ButtonLink>
    </header>
  );
}
