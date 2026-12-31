import { cacheLife } from "next/cache";
import { newTab, privacyUrl, termsUrl } from "@/lib/app-url";

// For now these are the app's own pages.
const LEGAL = [
  { label: "Privacy Policy", href: privacyUrl },
  { label: "Terms of Service", href: termsUrl },
];

// Cached, so the page stays static, and refreshed daily so the year turns over without a new deploy.
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  return (
    <footer data-theme="dark" className="bg-[#0a0a0a]">
      <div className="mx-auto flex w-full max-w-[90rem] flex-wrap items-center justify-between gap-x-8 px-5 py-4 text-sm sm:px-10">
        <p className="py-2 font-semibold">© {await currentYear()} The V3 Company</p>
        <ul className="flex flex-wrap items-center gap-x-6 text-muted">
          {LEGAL.map((item) => (
            <li key={item.href}>
              <a href={item.href} {...newTab(item.href)} className="inline-block py-2 transition-colors duration-300 hover:text-foreground">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
