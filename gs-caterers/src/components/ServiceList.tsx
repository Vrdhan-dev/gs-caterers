import Link from "next/link";
import Reveal from "./Reveal";
import { services } from "@/data/site";

export default function ServiceList({ heading = "Events we cater" }: { heading?: string }) {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal><h2 className="max-w-2xl text-3xl md:text-4xl">{heading}</h2></Reveal>
        <ul className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
          {services.map((s, i) => (
            <Reveal as="li" delay={i * 0.06} key={s.slug} className="group grid gap-2 py-6 transition-colors hover:bg-rose-tint/70 md:grid-cols-[16rem_1fr_auto] md:items-center md:gap-10 md:px-3">
              <h3 className="text-2xl text-beet">
                <Link href={`/services/${s.slug}`} className="underline-offset-4 group-hover:underline">{s.title}</Link>
              </h3>
              <p className="max-w-xl text-lg text-mute">{s.text}</p>
              <Link href={`/services/${s.slug}`} className="font-semibold text-beet underline underline-offset-4">
                {s.seoTitle.replace(" in Ambala Cantt", "")}
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
