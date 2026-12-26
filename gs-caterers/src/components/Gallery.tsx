import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { gallery } from "@/data/site";

export default function Gallery({ limit }: { limit?: number }) {
  const items = limit ? gallery.slice(0, limit) : gallery;
  return (
    <section id="gallery" className="section">
      <div className="wrap">
        <Reveal><h2 className="max-w-2xl text-3xl md:text-4xl">From our events</h2></Reveal>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {items.map((g, i) => (
            <Reveal
              as="figure"
              key={g.label}
              delay={(i % 3) * 0.08}
              className={`zoom-tile relative overflow-hidden rounded-md ${i === 0 ? "col-span-2 aspect-[16/9] md:col-span-1 md:row-span-2 md:aspect-auto" : "aspect-[4/3]"}`}
            >
              {g.src ? (
                <Image src={g.src} alt={g.alt || g.label} fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover" />
              ) : (
                <div className={`flex h-full min-h-[8rem] w-full items-end p-4 ${i % 2 === 0 ? "bg-beet text-white" : "bg-rose-tint text-beet"}`}>
                  <span className="font-display text-xl">{g.label}</span>
                </div>
              )}
            </Reveal>
          ))}
        </div>
        {limit && (
          <Reveal><Link href="/gallery" className="btn btn-beet mt-8">See all photos</Link></Reveal>
        )}
      </div>
    </section>
  );
}
