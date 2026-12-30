/*
 * A sound wave set among the words of the headline. Decoration only. It is about
 * as tall as a capital and centred on the lowercase letters beside it.
 */
export function VocalShape() {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className="inline-block h-[0.72em] w-[0.72em] shrink-0 fill-vocal align-middle">
      <rect x="0" y="34" width="22" height="32" rx="11" />
      <rect x="26" y="0" width="22" height="100" rx="11" />
      <rect x="52" y="18" width="22" height="64" rx="11" />
      <rect x="78" y="30" width="22" height="40" rx="11" />
    </svg>
  );
}
