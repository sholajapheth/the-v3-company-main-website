import Image from "next/image";
import Link from "next/link";
import { Faqs } from "@/components/site/faqs";
import { VocalShape } from "@/components/site/headline-shapes";
import { NeedMotion } from "@/components/site/need-motion";
import { RowArrow } from "@/components/site/row-arrow";
import { Story } from "@/components/site/story";
import { ButtonLink } from "@/components/ui/button";
import { challengeUrl, newTab, signUpUrl } from "@/lib/app-url";
import { settings } from "@/lib/content/settings";

const container = "mx-auto w-full max-w-[90rem] px-5 sm:px-10";

// Each visitor sees only what applies to them. `shown` is written out in full so Tailwind can see it.
// On a laptop with a mouse, these columns slide left to let the row's arrow in,
// and slide back once it has wiped away.
const makeRoom =
  "lg:transition-[translate] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:delay-300 lg:group-hover/row:delay-0 lg:group-focus-visible/row:delay-0 lg:[@media(hover:hover)]:will-change-[translate] lg:[@media(hover:hover)]:translate-x-13 lg:group-hover/row:!translate-x-0 lg:group-focus-visible/row:!translate-x-0";

// While one row is hovered or focused, the others step back.
const dimOthers =
  "[@media(hover:hover)]:[&:has(li:hover)>li:not(:hover)]:opacity-35 [&:has(a:focus-visible)>li:not(:has(a:focus-visible))]:opacity-35";

// Eases away from rest and eases into place.
const roll = "transition-[translate] duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";

const needs = [
  {
    id: "team",
    words: "my team",
    detail: "Training shaped around your people, your sector and the situations they face.",
    offers: [
      { name: "Customer-Facing Excellence", kind: "Corporate programme", body: "For staff whose words shape how customers see you.", href: "/training" },
      { name: "Communications Workshop", kind: "Teams and groups", body: "Find the gaps, practise the techniques, build better habits.", href: "/training" },
    ],
    action: { label: "Train your team", href: "/training" },
    shown: "group-has-[#need-team:checked]/need:block",
  },
  {
    id: "self",
    words: "myself",
    detail: "Three minutes a day on how you speak, sound and show up.",
    offers: [
      { name: "90-day challenge", kind: "Daily practice", body: "Short daily clips on words, voice and presence.", href: challengeUrl },
      { name: "V3 Devotional", kind: "Coming soon", body: "A daily guide that grows out of the challenge.", href: "/devotional" },
    ],
    action: { label: "Join the challenge", href: signUpUrl },
    shown: "group-has-[#need-self:checked]/need:block",
  },
  {
    id: "event",
    words: "my event",
    detail: "Winfrey Agbelese, on your stage.",
    offers: [{ name: "Speaking", kind: "Events", body: "Keynotes, seminars, facilitation and moderation.", href: "/speaking" }],
    action: { label: "Book Winfrey", href: "/speaking" },
    shown: "group-has-[#need-event:checked]/need:block",
  },
];

const devotionalMail = `mailto:${settings.email}?subject=${encodeURIComponent("Tell me when V3 Devotional pre-orders open")}`;
const answerLink = "mt-2 inline-block py-1 text-foreground underline";

// Only what V3 has already told us: nothing on prices, lengths, group sizes or places until it does.
const faqs = [
  { question: "What are the three Vs?", answer: "Verbal is what you say, Vocal is how you sound and Visual is how you show up." },
  { question: "Who is the training for?", answer: "Teams, leaders and professionals, including staff whose words shape how customers see you." },
  {
    question: "Which programmes do you run for teams?",
    answer:
      "Customer-Facing Excellence, a corporate programme for customer-facing staff, and the Communications Workshop for teams and groups, where you find the gaps, practise the techniques and build better habits.",
  },
  {
    question: "How do you work with a team?",
    answer:
      "In six steps: understand your goals, assess where people are, design the programme, practise, evaluate against what was agreed, and reinforce it with follow-up.",
  },
  { question: "Can Winfrey speak at our event?", answer: "Yes, for keynotes and seminars, and to facilitate or moderate." },
  {
    question: "What is the 90-day challenge?",
    answer: (
      <>
        <p>Daily practice in how you speak, sound and show up, with short clips on words, voice and presence.</p>
        <Link href={challengeUrl} {...newTab(challengeUrl)} className={answerLink}>
          Go to the challenge
        </Link>
      </>
    ),
  },
  {
    question: "When is the devotional out?",
    answer: (
      <>
        <p>There is no date yet. It is a daily guide that grows out of the challenge.</p>
        <a href={devotionalMail} className={answerLink}>
          Tell me when it opens
        </a>
      </>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <section className={`${container} pt-16 text-center lg:pt-28`}>
        {/* Ragged on purpose: the block is centred, its lines are left-aligned and the last one steps in. */}
        <h1 className="mx-auto w-fit text-left text-[clamp(2.5rem,11.6vw,5rem)] font-semibold leading-[0.82] tracking-[-0.05em] lg:text-[clamp(6rem,12vw,11rem)]">
          <span className="block">Better</span>
          <span className="block">communication</span>
          <span className="block pl-[1.2em] text-muted">
            <VocalShape /> starts here.
          </span>
        </h1>
        <p className="mx-auto mt-10 max-w-xl text-lg font-medium lg:mt-14 lg:text-xl">
          Training for teams, leaders and professionals in what they say, how they sound and how they show up.
        </p>
        <ButtonLink href="/training" className="mt-10 lg:mt-12">
          Train your team
        </ButtonLink>
      </section>

      {/*
       * Phones read the company, the photograph, then Winfrey. From lg the two
       * pieces of text share the left column and the photograph takes the right.
       */}
      <section className={`${container} mt-28 grid gap-10 lg:mt-48 lg:grid-cols-[1fr_1.05fr] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-28 lg:gap-y-0 xl:gap-x-44`}>
        <h2 className="text-2xl font-semibold leading-[1.15] tracking-[-0.025em] sm:text-3xl xl:text-[2.25rem]">
          The V3 Company is built on a simple principle: communication is a skill you can understand, develop, practise
          and improve. We help teams, leaders and professionals with what they say, how they sound and how they show up.
        </h2>
        <div className="sunset-wash relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Image src="/brand/winfrey-sticker.webp" alt="Winfrey Agbelese, founder of The V3 Company, seated in a wooden chair" fill sizes="(min-width: 90rem) 43rem, (min-width: 64rem) 50vw, 100vw" className="object-contain object-bottom" />
        </div>
        <div className="max-w-sm pl-8 lg:col-start-1 lg:ml-24 lg:mt-20 lg:max-w-md">
          <p className="text-muted">
            Winfrey Agbelese, our founder, is a communications strategist, broadcast media professional, speaker, trainer
            and leadership communication expert.
          </p>
          <p className="mt-4 text-muted">
            Her experience in broadcast media and communication training informs the direction of the company.
          </p>
          <Link href="/about" className="mt-3 inline-block py-2 font-medium underline">
            More about Winfrey
          </Link>
        </div>
      </section>

      {/* A story told by scrolling: the three Vs at work on one sentence. Full width, so it can pin. */}
      <section className="mt-16 lg:motion-safe:mt-0">
        <Story />
      </section>

      {/* A sentence the visitor finishes, which picks what is listed below it. Radios and :has(), no JavaScript. */}
      <fieldset className={`group/need ${container} min-w-0 pt-20 pb-8 sm:pb-20 lg:py-32`}>
        <legend className="sr-only">I&apos;m here for</legend>
        <NeedMotion initial="team">
        <p aria-hidden className="text-[clamp(2.5rem,13vw,4rem)] font-semibold leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-8xl">I&apos;m here for</p>
        <div className="mt-6 grid grid-cols-3 gap-2 sm:flex lg:mt-8">
          {needs.map((need, i) => (
            <label key={need.id} className="group/pill relative cursor-pointer overflow-hidden rounded-xl bg-[#e8e6e1] text-center text-base font-semibold tracking-[-0.02em] text-muted transition-colors duration-200 hover:text-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent sm:text-2xl lg:text-3xl">
              <input type="radio" name="need" value={need.id} id={`need-${need.id}`} defaultChecked={i === 0} className="sr-only" />
              {/*
               * On hover the words roll up and out of the button, and a copy rolls in
               * from below. Each fills the button, so its edges are what cut them off.
               */}
              <span className={`block px-2 py-3 group-hover/pill:-translate-y-full sm:px-6 lg:px-8 lg:py-4 ${roll}`}>{need.words}</span>
              <span aria-hidden className={`absolute inset-0 translate-y-full px-2 py-3 group-hover/pill:translate-y-0 sm:px-6 lg:px-8 lg:py-4 ${roll}`}>
                {need.words}
              </span>
            </label>
          ))}
        </div>
        <div data-panels className="relative">
        {needs.map((need) => (
          <div key={need.id} data-need={need.id} className={`group/panel hidden ${need.shown}`}>
            <p data-line className="pt-8 max-w-xl text-lg font-medium lg:pt-12 lg:text-2xl">{need.detail}</p>
            <ul className={`mt-6 lg:mt-8 ${dimOthers}`}>
              {need.offers.map((offer) => (
                <li key={offer.name} className="border-b border-border transition-opacity duration-500 ease-out group-data-leaving/panel:border-transparent">
                  <Link href={offer.href} {...newTab(offer.href)} className="group/row grid grid-cols-[minmax(0,1fr)_auto] gap-x-5 gap-y-3 py-6 lg:grid-cols-[1.4fr_12rem_1fr_1.25rem] lg:items-center lg:gap-x-8 lg:py-8">
                    <span data-line className="col-start-1 text-2xl font-semibold leading-tight tracking-[-0.02em] lg:text-3xl">{offer.name}</span>
                    {/* A phone runs the kind and the description on as one line under the name; a laptop gives each a column. */}
                    <span data-line className="col-span-2 text-sm font-medium lg:hidden">
                      <span className="text-muted">{offer.kind}</span>
                      <span aria-hidden className="px-2">•</span>
                      {offer.body}
                    </span>
                    <span data-line className={`text-sm font-medium text-muted max-lg:hidden lg:col-start-2 ${makeRoom}`}>{offer.kind}</span>
                    <span data-line className={`font-medium max-lg:hidden lg:col-start-3 ${makeRoom}`}>{offer.body}</span>
                    <span aria-hidden className="col-start-2 row-start-1 mt-2 self-start text-foreground lg:col-start-4 lg:mt-0 lg:self-center lg:justify-self-end">
                      {/* One box brings the arrow in, the other takes it out (see globals.css). */}
                      {/* The window that cuts the arrow off as it comes and goes, on hover or when the rows change. */}
                      <span className="block overflow-hidden">
                        <span data-rise className="block">
                          <RowArrow />
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {/* The button slides inside its own window, like a line of text. */}
            <div className="mt-8 overflow-clip pb-1">
              <div data-rise>
                <ButtonLink href={need.action.href} className="max-sm:w-full">
                  {need.action.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        ))}
        </div>
        </NeedMotion>
      </fieldset>

      {/* The devotional has no price or date yet, so it only asks who wants to hear. An email until there is a form. */}
      <section aria-labelledby="devotional" className={`${container} pt-8 lg:pt-12`}>
        <div className="corner-wash relative overflow-hidden rounded-2xl px-6 py-12 lg:p-20">
          <div className="relative">
            <p className="inline-block rounded-full bg-[#fafaf8] px-3 py-1 text-sm font-medium">Coming soon</p>
            <h2 id="devotional" className="mt-6 text-[clamp(2.5rem,13vw,4rem)] font-semibold leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
              V3 Devotional
            </h2>
            <div className="mt-8 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-md text-lg font-medium lg:text-2xl">
                A daily guide that grows out of the <span className="whitespace-nowrap">90-day</span> challenge.
              </p>
              <ButtonLink href={devotionalMail} variant="light" className="max-sm:w-full max-sm:*:px-3">
                Tell me when it opens
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="questions" className={`${container} grid gap-8 pt-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:pt-48`}>
        <h2 id="questions" className="text-[clamp(2.5rem,13vw,4rem)] font-semibold leading-[0.9] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
          Questions
        </h2>
        <Faqs items={faqs} />
      </section>

      {/* The way out of the page: the hero's offer once more. */}
      <section aria-labelledby="close" className={`${container} py-28 text-center lg:py-48`}>
        <h2 id="close" className="mx-auto max-w-[9em] text-balance text-[clamp(3rem,14vw,5rem)] font-semibold leading-[0.9] tracking-[-0.05em] sm:text-8xl lg:text-[9rem]">
          Help your team be <span className="whitespace-nowrap"><VocalShape /> heard.</span>
        </h2>
        <ButtonLink href="/training" className="mt-10 lg:mt-14">
          Train your team
        </ButtonLink>
      </section>
    </>
  );
}
