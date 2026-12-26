import QuoteForm from "./QuoteForm";
import { site, ratings, whatsappLink } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-beet text-white">
      <svg
        aria-hidden="true"
        className="plate-spin pointer-events-none absolute -bottom-52 -left-52 h-[40rem] w-[40rem] text-marigold opacity-30"
        viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.35"
      >
        <circle cx="50" cy="50" r="49" />
        <circle cx="50" cy="50" r="42" strokeDasharray="1.2 2.2" />
        <circle cx="50" cy="50" r="30" />
        <circle cx="50" cy="50" r="18" strokeDasharray="0.6 1.6" />
      </svg>
      <div className="wrap relative grid gap-10 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-20">
        <div>
          <h1 className="anim-up delay-1 text-4xl leading-tight md:text-6xl md:leading-[1.05]">
            Catering and event planning for your celebration in Ambala
          </h1>
          <p className="anim-up delay-2 mt-5 max-w-lg text-lg text-white/85">
            Weddings, engagements, birthdays and anniversaries. Tell us the date and the number of guests, and we will call you to plan the menu.
          </p>
          <div className="anim-up delay-3 mt-8 flex flex-wrap gap-3">
            <a href={site.phoneHref} className="btn btn-gold">Call {site.phone}</a>
            <a href={whatsappLink()} className="btn btn-outline-light" target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
          </div>
          <ul className="anim-up delay-4 mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            {ratings.map((r) => (
              <li key={r.source}><strong className="text-marigold">{r.score}</strong> on {r.source}</li>
            ))}
            <li>Based in Ambala Cantt</li>
          </ul>
        </div>
        <div className="anim-up delay-3"><QuoteForm /></div>
      </div>
    </section>
  );
}
