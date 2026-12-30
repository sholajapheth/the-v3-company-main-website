import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { signUpUrl } from "@/lib/app-url";

/* Three visitors, three next steps. Radio buttons and :has(), no JavaScript. */
const ROUTES = [
  {
    id: "team",
    choice: "I lead a team",
    title: "Staff who carry your brand well",
    points: ["Customer-facing excellence", "Leadership and managerial communication", "Presentations, pitches and difficult conversations"],
    action: { label: "Request a programme", href: "/training" },
    also: null,
  },
  {
    id: "me",
    choice: "I want to speak better",
    title: "Three minutes a day, on your phone",
    points: ["One short clip each for words, voice and presence", "Build a streak you can see", "Earn a certificate after 30 days"],
    action: { label: "Join the challenge", href: signUpUrl },
    also: { label: "About the V3 Devotional", href: "/devotional" },
  },
  {
    id: "speaker",
    choice: "I need a speaker",
    title: "Winfrey Agbelese, on your stage",
    points: ["Keynotes and seminars", "Conference facilitation and moderation", "Broadcast media and training background"],
    action: { label: "Request Winfrey to speak", href: "/speaking" },
    also: null,
  },
];

/* Written out in full so Tailwind can see each class. */
const SHOWN: Record<string, string> = {
  team: "group-has-[#route-team:checked]/route:block",
  me: "group-has-[#route-me:checked]/route:block",
  speaker: "group-has-[#route-speaker:checked]/route:block",
};

export function AudienceRouter() {
  return (
    <fieldset className="group/route grid min-w-0 gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
      <legend className="sr-only">Which describes you?</legend>
      <div>
        {ROUTES.map((route, i) => (
          <label key={route.id} className="flex cursor-pointer items-center gap-4 border-t border-border py-5 text-[1.75rem] font-semibold leading-tight tracking-[-0.03em] text-muted first:border-t-0 has-checked:text-foreground has-focus-visible:outline-2 has-focus-visible:outline-foreground sm:text-5xl lg:py-8">
            <input type="radio" name="route" id={`route-${route.id}`} defaultChecked={i === 0} className="peer sr-only" />
            <span aria-hidden className="size-3 shrink-0 rounded-full border-2 border-current peer-checked:border-accent peer-checked:bg-accent" />
            {route.choice}
          </label>
        ))}
      </div>
      <div className="rounded-xl border border-border bg-surface p-6 sm:p-10">
        {ROUTES.map((route) => (
          <div key={route.id} className={`hidden ${SHOWN[route.id]}`}>
            <h3 className="text-3xl font-semibold leading-none tracking-[-0.03em] sm:text-4xl">{route.title}</h3>
            <ul className="mt-6">
              {route.points.map((point) => (
                <li key={point} className="border-t border-border py-3 font-medium">{point}</li>
              ))}
            </ul>
            <ButtonLink href={route.action.href} variant="light" className="mt-6 w-full sm:w-auto">
              {route.action.label}
            </ButtonLink>
            {route.also && (
              <Link href={route.also.href} className="mt-3 block w-fit py-2 font-medium underline">
                {route.also.label}
              </Link>
            )}
          </div>
        ))}
      </div>
    </fieldset>
  );
}
