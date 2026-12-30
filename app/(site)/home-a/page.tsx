import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arc } from "@/components/site/arc";
import { AudienceRouter } from "@/components/site/audience-router";
import { ThreeWays } from "@/components/site/three-ways";
import { ButtonLink } from "@/components/ui/button";

// From "The V3 Method" in the company profile.
const pillars = [
  {
    code: "V1",
    name: "Verbal",
    line: "The power of words and ideas",
    colour: "text-verbal",
    skills: ["Clear, concise expression", "Message structure", "Storytelling", "Persuasive speaking", "Active listening"],
  },
  {
    code: "V2",
    name: "Vocal",
    line: "The power of delivery",
    colour: "text-vocal",
    skills: ["Tone and vocal variety", "Pace and pauses", "Articulation", "Volume and projection", "Speaking under pressure"],
  },
  {
    code: "V3",
    name: "Visual",
    line: "The power of presence",
    colour: "text-visual",
    skills: ["Body language and gestures", "Posture", "Eye contact", "Stage presence", "On-camera presence"],
  },
];

const container = "mx-auto w-full max-w-[90rem] px-5 sm:px-10";
const heading = "text-balance text-[2.25rem] font-semibold leading-[0.95] tracking-[-0.035em] sm:text-6xl lg:text-7xl";

/* The first direction, kept for reference. Delete once it is no longer wanted. */
export const metadata: Metadata = { title: "Home, first direction", robots: { index: false } };

export default function HomeA() {
  return (
    <>
      <section className={`${container} pb-16 pt-6 lg:pb-24 lg:pt-12`}>
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
          <h1 className="text-[clamp(2.75rem,12vw,4rem)] font-semibold leading-[0.9] tracking-[-0.045em] sm:text-7xl lg:text-[clamp(5rem,7.4vw,7.25rem)]">
            Better
            <br />
            communication
            <br />
            starts here.
          </h1>
          <div>
            <p className="max-w-md text-lg font-medium lg:text-xl">
              The V3 Company trains teams, leaders and professionals to communicate with power, purpose and precision.
            </p>
            <ButtonLink href="/training" className="mt-8 w-full sm:w-auto">
              Train your team
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* The stage: the method, shown on one sentence. */}
      <div data-theme="dark" className="relative bg-background">
        <Arc className="fill-[#141414]" />
        <section className={`${container} py-14 lg:py-20`}>
          <ThreeWays />
        </section>
      </div>

      <section className={`${container} py-20 lg:py-32`}>
        <h2 className={`${heading} mb-10 max-w-[16ch] lg:mb-16`}>Where do you come in?</h2>
        <AudienceRouter />
      </section>

      <div data-theme="dark" className="relative bg-background">
        <Arc className="fill-[#141414]" />
        <section className={`${container} py-16 lg:py-24`}>
          <h2 className={`${heading} max-w-[18ch]`}>One method, three parts that work together</h2>
          <p className="mt-6 max-w-xl text-lg text-muted">
            A well-built message can fail without vocal variety. A confident voice loses credibility when the body says
            otherwise. The V3 Method works on all three.
          </p>
          <ol className="mt-12 lg:mt-20">
            {pillars.map((pillar) => (
              <li key={pillar.code} className="grid gap-5 border-t border-border py-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-12">
                <div>
                  <p className="label text-muted">{pillar.code} · {pillar.line}</p>
                  <h3 className={`mt-2 text-[clamp(4rem,22vw,11rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.05em] ${pillar.colour}`}>
                    {pillar.name}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {pillar.skills.map((skill) => (
                    <li key={skill} className="rounded-full border border-border px-4 py-2 text-sm font-medium lg:text-base">{skill}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className={`${container} grid gap-10 py-20 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-24 lg:py-32`}>
        <div className="grain relative mx-auto w-full max-w-md overflow-hidden rounded-xl lg:max-w-none">
          <Image src="/brand/winfrey-founder.webp" alt="Winfrey Agbelese, founder of The V3 Company, seated in a wooden chair" width={760} height={950} sizes="(min-width: 64rem) 36rem, 90vw" className="h-auto w-full" />
        </div>
        <figure>
          <p className="label text-muted">Founder</p>
          <blockquote className={`${heading} mt-5`}>
            From having something to say to saying it so people <span className="font-serif font-normal italic">listen.</span>
          </blockquote>
          <figcaption className="mt-8 max-w-xl text-lg">
            <strong>Winfrey Agbelese</strong> is a communications strategist, broadcast media professional, speaker and
            trainer. That experience shapes everything V3 teaches.
          </figcaption>
          <Link href="/about" className="mt-6 inline-block py-2 font-medium underline">
            More about Winfrey
          </Link>
        </figure>
      </section>
    </>
  );
}
