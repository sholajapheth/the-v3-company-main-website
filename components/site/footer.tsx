import { settings } from "@/lib/content/settings";

export function Footer() {
  return (
    <footer data-theme="dark" className="bg-[#0a0a0a]">
      <div className="mx-auto flex w-full max-w-[90rem] flex-wrap items-center justify-between gap-x-8 px-5 py-4 text-sm sm:px-10">
        <p className="py-2 font-semibold">© The V3 Company</p>
        <ul className="flex flex-wrap items-center gap-x-6 text-muted">
          {settings.phone && <li className="py-2">{settings.phone}</li>}
          {[{ label: settings.email, href: `mailto:${settings.email}` }, ...settings.socials].map((item) => (
            <li key={item.href}>
              <a href={item.href} className="inline-block py-2 hover:text-foreground">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
