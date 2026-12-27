import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { signInUrl } from "@/lib/app-url";

export function SiteHeader() {
  return (
    <header className="relative z-50 mx-auto my-3 flex h-16 w-[calc(100%-1.5rem)] items-center justify-between px-2.5 sm:my-6 sm:w-[calc(100%-3rem)]">
      <Link href="/" className="flex min-h-11 items-center">
        <Image src="/brand/logo-wordmark-header.png" alt="The V3 Company" width={79} height={36} className="h-7 w-auto sm:h-9" />
      </Link>
      <ButtonLink href={signInUrl} variant="light" size="sm">
        Sign in
      </ButtonLink>
    </header>
  );
}
