/**
 * A price in both currencies; CSS shows the one picked with the currency
 * switch (html[data-cur="usd"]). Server component, no JS.
 */
export function Money({ inr, usd, className = "" }: { inr: string; usd: string; className?: string }) {
  return (
    <span className={`tabular-nums ${className}`}>
      <span className="c-inr">{inr}</span>
      <span className="c-usd">{usd}</span>
    </span>
  );
}
