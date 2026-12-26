import Reveal from "./Reveal";
import { reasons } from "@/data/site";

export default function Reasons() {
  return (
    <section className="section bg-rose-tint">
      <div className="wrap">
        <Reveal><h2 className="max-w-2xl text-3xl md:text-4xl">Why families choose us</h2></Reveal>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1} className="lift border-t-2 border-beet pt-3">
              <h3 className="text-xl text-beet">{r.title}</h3>
              <p className="mt-2 text-lg text-mute">{r.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
