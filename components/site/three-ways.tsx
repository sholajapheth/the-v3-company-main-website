import Image from "next/image";

/*
 * "One message, three ways": the same line, worked on by each V in turn.
 * Radio buttons and :has() do the switching, so it needs no JavaScript.
 * The line is made up to show the method. It is not a quote from anyone.
 */

const WAYS = [
  { id: "said", tab: "As said", note: "A good point, buried. This is how most of us first say it." },
  { id: "verbal", tab: "Verbal", note: "What you say. Cut what carries no meaning and lead with the point." },
  { id: "vocal", tab: "Vocal", note: "How you sound. Pause before the point and lean on the word that matters." },
  { id: "visual", tab: "Visual", note: "How you look and move. Let your eyes, posture and hands agree with your words." },
] as const;

/* A word that carries nothing: struck out and shrunk once Verbal is applied. */
function Filler({ children }: { children: string }) {
  return (
    <>
      <span className="decoration-accent transition-[font-size,color] duration-500 motion-reduce:transition-none group-has-[#way-verbal:checked]/ways:text-[0.45em] group-has-[#way-verbal:checked]/ways:text-muted group-has-[#way-verbal:checked]/ways:line-through group-has-[#way-vocal:checked]/ways:hidden group-has-[#way-visual:checked]/ways:hidden">
        {children}
      </span>{" "}
    </>
  );
}

/* A breath, shown only for Vocal. */
function Pause() {
  return <span aria-hidden className="mx-[0.2em] hidden font-light text-accent group-has-[#way-vocal:checked]/ways:inline">/</span>;
}

const NOTES_ON_PHOTO = [
  { text: "Steady eye contact", spot: "left-2 top-[14%] sm:-left-10" },
  { text: "Open, level shoulders", spot: "right-2 top-[40%] sm:-right-10" },
  { text: "Still, deliberate hands", spot: "left-2 bottom-[18%] sm:-left-10" },
];

export function ThreeWays() {
  return (
    <fieldset className="group/ways min-w-0">
      <legend className="label text-muted">One message, three ways</legend>

      <div className="mt-5 grid grid-cols-4 gap-1 rounded-full border border-border p-1 sm:inline-grid">
        {WAYS.map((way) => (
          <label key={way.id} className="flex min-h-11 cursor-pointer items-center justify-center rounded-full px-1 font-mono text-[0.75rem] font-bold uppercase tracking-wide has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground sm:px-6 sm:text-[0.8125rem]">
            <input type="radio" name="way" id={`way-${way.id}`} defaultChecked={way.id === "said"} className="sr-only" />
            {way.tab}
          </label>
        ))}
      </div>

      <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:min-h-[30rem] lg:group-has-[#way-visual:checked]/ways:grid-cols-[1.2fr_1fr] lg:group-has-[#way-visual:checked]/ways:gap-24">
        <p className="max-w-[20ch] text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-6xl lg:text-7xl lg:group-has-[#way-visual:checked]/ways:text-6xl">
          <Filler>So, um, I just wanted to maybe say that I think</Filler>
          <span className="group-has-[#way-said:checked]/ways:lowercase group-has-[#way-vocal:checked]/ways:font-light">We can </span>
          <Filler>probably</Filler>
          <span className="group-has-[#way-vocal:checked]/ways:font-light">do </span>
          <Pause />
          <span className="group-has-[#way-vocal:checked]/ways:text-[1.35em] group-has-[#way-vocal:checked]/ways:font-extrabold group-has-[#way-vocal:checked]/ways:text-accent">better</span>
          <Pause />{" "}
          <span className="group-has-[#way-vocal:checked]/ways:font-light">for our customers.</span>
        </p>

        {/* Loaded only when Visual is chosen: a hidden lazy image is not fetched. */}
        <div className="relative mx-auto hidden w-full max-w-sm group-has-[#way-visual:checked]/ways:block">
          <div className="grain relative overflow-hidden rounded-xl">
            <Image src="/brand/winfrey-presence.webp" alt="Winfrey Agbelese seated, leaning in, looking straight at the camera with her fingertips together" width={640} height={800} sizes="(min-width: 40rem) 24rem, 90vw" className="h-auto w-full" />
          </div>
          <ul className="contents">
            {NOTES_ON_PHOTO.map((note) => (
              <li key={note.text} className={`absolute rounded-md bg-visual px-3 py-1.5 text-sm font-bold text-[#141414] shadow-lg ${note.spot}`}>
                {note.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 min-h-14 border-t border-border pt-5">
        {WAYS.map((way) => (
          <p key={way.id} className={`hidden max-w-2xl text-lg font-medium lg:text-2xl ${NOTE_SHOWN[way.id]}`}>
            {way.note}
          </p>
        ))}
      </div>
    </fieldset>
  );
}

/* Written out in full so Tailwind can see each class. */
const NOTE_SHOWN = {
  said: "group-has-[#way-said:checked]/ways:block",
  verbal: "group-has-[#way-verbal:checked]/ways:block",
  vocal: "group-has-[#way-vocal:checked]/ways:block",
  visual: "group-has-[#way-visual:checked]/ways:block",
};
