import Image from "next/image";
import { AppPreview } from "@/components/ui/app-preview";
import { ButtonLink } from "@/components/ui/button";
import { FloatingSignIn } from "@/components/ui/floating-sign-in";
import { Marquee } from "@/components/ui/marquee";
import { SiteHeader } from "@/components/ui/site-header";
import { StepList } from "@/components/ui/step-list";
import { PILLARS } from "@/components/ui/pillars";
import { signUpUrl } from "@/lib/app-url";

const steps = [
  {
    title: "Watch",
    body: "Three one-minute clips to improve how you speak, sound and show up.",
    fill: "bg-foreground lg:translate-x-6 lg:translate-y-6 lg:-rotate-6",
    // play button
    icon: "M10,16.5V7.5L16,12M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z",
  },
  {
    title: "Stay consistent",
    body: "Mark the day done. Come back the next day.",
    fill: "bg-foreground lg:z-10",
    // flame
    icon: "M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z",
  },
  {
    title: "Get certified",
    body: "Complete 30 days and earn your certificate.",
    fill: "bg-foreground lg:z-[15] lg:translate-y-6 lg:rotate-6",
    // trophy
    icon: "M18 2C17.1 2 16 3 16 4H8C8 3 6.9 2 6 2H2V11C2 12 3 13 4 13H6.2C6.6 15 7.9 16.7 11 17V19.08C8 19.54 8 22 8 22H16C16 22 16 19.54 13 19.08V17C16.1 16.7 17.4 15 17.8 13H20C21 13 22 12 22 11V2H18M6 11H4V4H6V11M20 11H18V4H20V11Z",
  },
];

// Sample clip titles for the picture of the Today screen.
const previewTitles = ["Name your filler words", "Record your voice, hear the mumble", "Fix your posture on camera"];

const skills = [
  "Filler words",
  "Message structure",
  "Storytelling",
  "Tone & vocal variety",
  "Pace & pauses",
  "Articulation",
  "Body language",
  "Eye contact",
  "Stage presence",
  "On-camera presence",
  "Vocabulary & framing",
  "Breath control",
];

const audiences = [
  "Corporate teams",
  "Executives & emerging leaders",
  "Entrepreneurs & founders",
  "Customer-facing professionals",
  "Media professionals & public figures",
  "Educators & young professionals",
];

const philosophy = [
  { name: "Power", body: "Communication that builds confidence, influences decisions and drives action." },
  { name: "Purpose", body: "Every engagement built around clear objectives and a meaningful outcome." },
  { name: "Precision", body: "Clarity of thought, intentional expression, excellence in execution." },
];

// Where each V sits around the hero sticker: Verbal, Vocal, Visual.
const vSpots = ["-left-5 top-1/4 -rotate-12 sm:-left-20", "-right-4 bottom-1/3 rotate-6 sm:-right-16", "-left-4 bottom-[12%] rotate-3 sm:-left-12"];

const section = "mx-auto w-full max-w-[100rem] px-5 py-14 sm:px-10 lg:py-20";

// The arched top of a band, drawn over the bottom of the section above it.
function Arc({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 10" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-6 w-full sm:h-16 lg:h-24 ${className}`}>
      <path d="M0 10Q50 -10 100 10Z" />
    </svg>
  );
}

export default function ChallengePage() {
  return (
    <div data-theme="light" className="flex flex-1 flex-col">
      <SiteHeader />
      <FloatingSignIn />

      {/* A full-width panel with the header floating on top. */}
      <main className="-mt-[88px] sm:-mt-[112px] flex flex-col">
        <div className="flex flex-1 flex-col overflow-hidden bg-surface pt-[76px] sm:pt-[88px] text-foreground">
        {/* One centred column. */}
        <div className="mx-auto flex w-full max-w-[100rem] flex-col items-center gap-10 px-5 pb-16 pt-10 sm:px-10 sm:pb-32 sm:pt-16 lg:pb-44">
          <div className="flex flex-col items-center text-center">
            <p className="mb-5 rounded-full bg-[#2e2e2e] px-4 py-2 font-mono text-[0.8125rem] font-bold uppercase tracking-wide text-foreground">
              Kicks off 2 Jan
            </p>
            <h1 className="text-[clamp(2.25rem,10.5vw,3.5rem)] font-semibold leading-[0.9] tracking-[-0.03em] lg:text-[clamp(4rem,7.5vw,6rem)]">
              3 minutes
              <span className="block whitespace-nowrap">
                a day. <span className="font-serif font-normal italic">That&apos;s it.</span>
              </span>
            </h1>

            <p className="mt-7 max-w-lg font-medium text-base text-muted sm:text-lg">
              One minute each for how you speak, sound and show up. No workshops,
              no homework, just the streak.
            </p>

            <ButtonLink href={signUpUrl} variant="primary" className="mt-8">
              Start
              <svg aria-hidden viewBox="0 0 24 24" className="ml-1.5 h-5 w-5">
                {/* Play icon: Material Design Icons by Pictogrammers */}
                <path fill="currentColor" d="M8 5.14v14l11-7z" />
              </svg>
            </ButtonLink>

            {/* Winfrey as a torn-out sticker, with the three Vs stuck around her */}
            <div className="relative mt-10 w-72 sm:w-[28rem]">
              <Image
                src="/brand/founder-sticker.webp"
                alt="Winfrey Agbelese, founder of The V3 Company"
                width={502}
                height={456}
                preload
                // Served as made: resizing and re-compressing it blurs the face and the paper edge.
                unoptimized
                className="h-auto w-full"
              />
              <ul aria-label="The three Vs">
                {Object.values(PILLARS).map((pillar, i) => (
                  <li
                    key={pillar.name}
                    className={`absolute rounded-md border-[3px] border-foreground px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide text-background sm:text-sm ${pillar.badge} ${vSpots[i]}`}
                  >
                    {pillar.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        </div>
      </main>

      {/* Rises over the bottom of the hero on an arc; the hero leaves room for it below Winfrey. */}
      <div className="relative">
      <Arc className="fill-background" />
      <section className={`${section} overflow-x-clip pt-24! pb-24! lg:pt-32! lg:pb-40!`}>
        <h2 className="text-center text-[2.25rem] font-semibold leading-[0.9] tracking-[-0.03em] sm:text-6xl lg:text-7xl">How it works</h2>
        <StepList className="step-cards mx-auto mt-20 lg:mt-24 flex max-w-sm flex-col gap-6 lg:grid lg:max-w-6xl lg:grid-cols-3 lg:pb-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              style={{ "--i": i } as React.CSSProperties}
              className={`relative flex aspect-[3/4] max-lg:origin-top max-lg:sticky max-lg:top-[calc(5rem+var(--i)*0.875rem)] max-lg:mb-[calc((2-var(--i))*0.875rem)] flex-col items-center justify-between rounded-xl px-8 py-4 text-center lg:px-5 xl:px-8 text-background shadow-[0_6px_28px_rgba(0,0,0,0.45)] ${step.fill}`}
            >
              {/* Icons: Material Design Icons by Pictogrammers */}
              <svg aria-hidden viewBox="0 0 24 24" className="mt-4 h-24 w-24 fill-current lg:h-32 lg:w-32">
                <path d={step.icon} />
              </svg>
              <div>
                <h3 className="text-3xl font-extrabold uppercase leading-[0.9] tracking-[-0.03em] lg:text-2xl xl:text-3xl">
                  {step.title}
                </h3>
                <p className="mx-auto mt-3 max-w-[26ch] font-medium">{step.body}</p>
              </div>
              <span className="flex size-10 items-center justify-center rounded-full bg-background text-sm font-bold text-foreground">{i + 1}</span>
            </li>
          ))}
        </StepList>
      </section>
      </div>

      {/* The skills, turning on their arc from edge to edge. With reduced motion they wrap instead. */}
      {/* The next heading tucks up under the arch, where the ends of the arc hang low but the middle is empty. */}
      <div className="overflow-hidden motion-safe:sm:-mb-[10vw]">
        <Marquee items={skills} className="motion-reduce:h-auto! motion-safe:h-44! motion-safe:sm:h-[calc(24vw+7rem)]! motion-safe:lg:h-[calc(24.2vw+4px)]!" />
      </div>

      <section className={`${section} pt-6! pb-36! sm:pb-44! lg:pt-12! lg:pb-56!`}>
        <h2 className="mx-auto max-w-[18ch] text-balance text-center text-[2.25rem] font-semibold leading-[0.9] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
          What three minutes look like
        </h2>
        <p className="mt-5 text-center font-medium text-muted sm:text-lg">
          One for your words, one for your voice, one for your presence.
        </p>

        <div className="mt-16 lg:mt-20">
          <AppPreview titles={previewTitles} />
        </div>
      </section>

      {/* The founder and her line. Everything from here down is dark, rising in on an arc. */}
      <div data-theme="dark" className="relative bg-[#0a0a0a]">
      <Arc className="fill-[#0a0a0a]" />
      <section className={`${section} py-24! lg:py-32!`}>
        <figure className="mx-auto grid max-w-[82rem] gap-y-10 lg:grid-cols-[1fr_2.5fr] lg:gap-x-12">
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
            <figcaption className="text-center lg:text-left">
              <div className="relative mx-auto size-28 overflow-hidden rounded-full lg:mx-0">
                <Image
                  src="/brand/founder.jpg"
                  alt="Winfrey Agbelese, founder of The V3 Company"
                  fill
                  sizes="7rem"
                  className="object-cover object-[center_20%] grayscale"
                />
              </div>
              <p className="mt-4 font-semibold">Winfrey Agbelese</p>
              <p className="text-sm text-muted">Founder</p>
            </figcaption>
            <div aria-hidden className="flex flex-col items-center text-accent lg:block">
              <p className="-rotate-6 whitespace-nowrap font-serif text-3xl italic">Why V3?</p>
              <svg viewBox="0 0 48 48" className="mt-2 size-12 fill-none lg:ml-auto stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                {/* Points down at the quote when stacked, and across to it on desktop. */}
                <path className="lg:hidden" d="M21 4C35 14 35 29 24 43M33 40l-9 3-1-10" />
                <path className="max-lg:hidden" d="M6 2C6 26 20 40 42 40M35 34l7 6-8 4" />
              </svg>
            </div>
          </div>

          <div>
            <blockquote className="text-balance text-center lg:text-left text-[2.5rem] font-medium leading-[1.1] tracking-[-0.04em] sm:text-6xl sm:leading-[1.1] lg:text-7xl lg:leading-[1.1]">
              Communicate with power, purpose &amp; precision.
            </blockquote>
            <dl className="mt-14 lg:mt-20">
              {philosophy.map((value) => (
                <div key={value.name} className="grid gap-3 border-t border-border py-8 first:border-t-0 sm:grid-cols-2 sm:gap-8 lg:pb-16">
                  <dt className="text-2xl font-medium tracking-[-0.02em]">{value.name}</dt>
                  <dd className="max-w-[40ch] text-muted">{value.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </figure>
      </section>

      <section className={`${section} pt-0!`}>
        {/* The conference, as a ticket. The two dots are the notches at the ends of its perforation. */}
        <p className="mx-auto mb-24 flex lg:mb-32 w-fit -rotate-3 items-stretch overflow-hidden rounded-xl bg-foreground text-left text-background shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
          <span className="flex flex-col items-center justify-center px-5 py-4 sm:px-7">
            <span className="text-5xl font-extrabold leading-none tracking-[-0.04em]">3</span>
            <span className="mt-1 whitespace-nowrap font-mono text-xs font-bold uppercase tracking-wide">Apr 2027</span>
          </span>
          <span className="relative flex flex-col justify-center border-l-2 border-dashed border-background/30 py-4 pl-5 pr-5 sm:pl-6 sm:pr-8">
            <span aria-hidden className="absolute -left-[9px] -top-2 size-4 rounded-full bg-[#0a0a0a]" />
            <span aria-hidden className="absolute -bottom-2 -left-[9px] size-4 rounded-full bg-[#0a0a0a]" />
            <span className="font-mono text-xs font-bold uppercase tracking-wide">Coming up</span>
            <span className="mt-1 text-xl font-semibold leading-tight tracking-[-0.02em] sm:text-2xl">The V3 Conference</span>
            <span className="font-serif text-lg italic sm:text-xl">Lagos</span>
          </span>
        </p>
        <h2 className="mx-auto max-w-[18ch] text-balance text-center text-[2.25rem] font-semibold leading-[0.9] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
          For those whose words matter
        </h2>
        {/* Two copies side by side, so the loop has no seam. Still and wrapped under reduced motion. */}
        <div className="-mx-5 mt-16 max-w-6xl overflow-hidden motion-reduce:mx-0 sm:mx-auto lg:mt-20 sm:[mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)] motion-reduce:![mask-image:none]">
          <div className="flex w-max animate-scroll hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy} className={`flex gap-3 pr-3 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0 ${copy ? "motion-reduce:hidden" : ""}`}>
                {audiences.map((a) => (
                  <li key={a} className="whitespace-nowrap motion-reduce:whitespace-normal rounded-full bg-white px-6 py-3 font-mono text-sm font-bold uppercase tracking-wide text-background">
                    {a}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section id="start" className={`${section} pt-0! text-center`}>
        <ButtonLink href={signUpUrl} size="huge" className="w-full max-w-6xl outline-foreground!">
          Start
          <svg aria-hidden viewBox="0 0 24 24" className="ml-2 size-16 fill-current sm:size-24">
            {/* Play icon: Material Design Icons by Pictogrammers */}
            <path d="M8 5.14v14l11-7z" />
          </svg>
        </ButtonLink>
      </section>
      </div>
    </div>
  );
}
