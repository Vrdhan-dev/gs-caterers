import Reveal from "./Reveal";
import { ratings, reviews, site } from "@/data/site";

export default function Reviews() {
  return (
    <section id="reviews" className="section bg-rose-tint">
      <div className="wrap">
        <Reveal><h2 className="max-w-2xl text-3xl md:text-4xl">What customers say</h2></Reveal>
        <dl className="mt-8 flex flex-wrap gap-x-14 gap-y-6">
          {ratings.map((r, i) => (
            <Reveal key={r.source} delay={i * 0.12}>
              <dt className="text-mute">{r.source}</dt>
              <dd className="font-display text-5xl text-beet">
                {r.score}
                <span className="ml-2 font-body text-base text-mute">from {r.detail}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
        {reviews.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.1}>
                <blockquote className="border-l-4 border-marigold bg-white p-5">
                  <p className="text-lg">{r.text}</p>
                  <footer className="mt-3 text-sm text-mute">{r.name}, {r.event}</footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        )}
        <Reveal>
          <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block font-semibold text-beet underline underline-offset-4">
            Read our reviews on Google
          </a>
        </Reveal>
      </div>
    </section>
  );
}
