/** The arched top of a band, drawn over the bottom of the section above it. */
export function Arc({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 10" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-6 w-full sm:h-12 lg:h-20 ${className}`}>
      <path d="M0 10Q50 -10 100 10Z" />
    </svg>
  );
}
