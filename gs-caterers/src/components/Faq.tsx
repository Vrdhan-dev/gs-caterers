import Reveal from "./Reveal";
import JsonLd from "./JsonLd";
import { faqs } from "@/data/site";

export default function Faq() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="section">
      <JsonLd data={ld} />
      <div className="wrap max-w-3xl">
        <Reveal><h2 className="text-3xl md:text-4xl">Questions we are often asked</h2></Reveal>
        <div className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <details className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-beet">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl leading-none text-marigold-dark transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 text-lg text-mute">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
