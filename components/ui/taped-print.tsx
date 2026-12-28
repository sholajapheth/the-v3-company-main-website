import Image from "next/image";

/* The founder as a photo stuck into a scrapbook: a worn print, tape, and a clipped note. */
export function TapedPrint() {
  return (
    <figcaption className="relative w-64 pb-10 sm:w-72 lg:w-full lg:max-w-80">
      <div className="-rotate-3 drop-shadow-[0_14px_22px_rgba(0,0,0,0.6)]">
        <div className="torn-print bg-[#d8c7a3] p-1">
          <div className="bg-[#1b1815] px-3 pb-8 pt-3">
            <Image
              src="/brand/founder-print.webp"
              alt="Winfrey Agbelese smiling"
              width={520}
              height={650}
              unoptimized
              className="h-auto w-full"
            />
          </div>
        </div>
        <span aria-hidden className="torn-tape absolute -top-3 left-[34%] h-8 w-1/3 rotate-3 bg-[#c4aa7c]/80" />
      </div>
      <div className="absolute -right-4 bottom-0 rotate-4 drop-shadow-[0_8px_12px_rgba(0,0,0,0.5)]">
        <p className="torn-note bg-[#fbfaf6] px-6 pb-4 pt-5 text-left font-hand leading-tight text-[#1a1918]">
          <span className="block whitespace-nowrap text-2xl">Winfrey Agbelese</span>
          <span className="block text-lg">Founder</span>
        </p>
        {/* Paper clip */}
        <Image
          src="/brand/paperclip.webp"
          alt=""
          width={160}
          height={166}
          unoptimized
          className="absolute -top-6 right-1 h-auto w-12 -rotate-[32deg] drop-shadow-[1px_2px_1px_rgba(0,0,0,0.35)]"
        />
      </div>
    </figcaption>
  );
}
