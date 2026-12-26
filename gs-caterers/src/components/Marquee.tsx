import { tickerItems } from "@/data/site";

export default function Marquee() {
  const row = [...tickerItems, ...tickerItems];
  return (
    <div className="marquee overflow-hidden bg-beet-deep py-4 text-white/85" aria-label="Events we cater">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-xl">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10" aria-hidden={i >= tickerItems.length}>
            {t}
            <span className="h-2 w-2 rounded-full bg-marigold" />
          </span>
        ))}
      </div>
    </div>
  );
}
