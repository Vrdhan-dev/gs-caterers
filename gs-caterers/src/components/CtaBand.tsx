import Link from "next/link";
import Reveal from "./Reveal";
import { site } from "@/data/site";

export default function CtaBand() {
  return (
    <section className="bg-marigold px-5 py-12 text-beet-deep">
      <Reveal className="wrap flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <h2 className="max-w-xl text-3xl">Planning an event? Tell us the date and the number of guests.</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact#quote" className="btn btn-beet">Get a quote</Link>
          <a href={site.phoneHref} className="btn border-2 border-beet-deep text-beet-deep hover:bg-beet-deep hover:text-white">Call {site.phone}</a>
        </div>
      </Reveal>
    </section>
  );
}
