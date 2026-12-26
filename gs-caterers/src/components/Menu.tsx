import Link from "next/link";
import Reveal from "./Reveal";
import { menu, packages } from "@/data/site";

export default function Menu({ teaser = false }: { teaser?: boolean }) {
  const cats = teaser ? menu.slice(0, 3) : menu;
  return (
    <section id="menu" className={`section ${teaser ? "bg-pistachio-tint" : ""}`}>
      <div className="wrap">
        <Reveal>
          <h2 className="max-w-2xl text-3xl md:text-4xl">{teaser ? "From our menu" : "Menus and packages"}</h2>
          <p className="mt-3 max-w-xl text-lg text-mute">
            Every menu is planned around your event, your guests and your budget. These are some of the dishes our customers ask for most.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {cats.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 0.08} className="border-t-2 border-beet pt-3">
              <h3 className="text-xl text-beet">{c.name}</h3>
              <ul className="mt-2 space-y-1 text-lg">{c.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </Reveal>
          ))}
        </div>

        {!teaser && (
          <>
            <Reveal><h3 className="mt-16 text-2xl">Packages</h3></Reveal>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {packages.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.1} className={`lift rounded-md bg-pistachio-tint p-6 ${i === 2 ? "md:py-8" : ""}`}>
                  <h4 className="font-display text-xl text-beet">{p.name}</h4>
                  <p className="mt-2 text-mute">{p.text}</p>
                </Reveal>
              ))}
            </div>
          </>
        )}
        <Reveal>
          {teaser ? (
            <Link href="/menu" className="btn btn-beet mt-8">See the full menu and packages</Link>
          ) : (
            <Link href="/contact#quote" className="btn btn-beet mt-8">Ask for a menu quote</Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
