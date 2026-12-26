import Reveal from "./Reveal";
import { site, whatsappLink } from "@/data/site";

export default function Contact() {
  const a = site.address;
  return (
    <section id="contact" className="section bg-beet text-white">
      <div className="wrap grid gap-10 md:grid-cols-2">
        <Reveal>
          <h2 className="text-3xl md:text-4xl">Visit or call us</h2>
          <address className="mt-6 space-y-1 text-lg not-italic text-white/90">
            <p>{site.name}</p>
            <p>{a.line1}</p>
            <p>{a.line2}</p>
            <p>{a.city}, {a.state} {a.pin}</p>
          </address>
          <p className="mt-4 text-white/90">{site.hours}</p>
          <p className="mt-4 text-lg">
            <a href={site.phoneHref} className="font-semibold underline underline-offset-4">{site.phone}</a>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold">Get directions</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">Message on WhatsApp</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="aspect-[4/3] overflow-hidden rounded-md bg-beet-deep">
          <iframe title={`Map of ${site.name}`} src={site.mapsEmbed} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </Reveal>
      </div>
    </section>
  );
}
