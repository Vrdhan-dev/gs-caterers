import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageTitle from "@/components/PageTitle";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import { services, site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({
    title: s.seoTitle,
    description: `${s.text} Call ${site.phone} or send an enquiry to G.S Caterer & Planner.`,
    path: `/services/${s.slug}`,
    keywords: s.keywords,
  });
}

export default async function ServicePage({ params }: { params: Params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  const others = services.filter((x) => x.slug !== s.slug);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.seoTitle,
    description: s.lead,
    serviceType: s.title,
    areaServed: { "@type": "City", name: "Ambala" },
    provider: { "@id": `${site.url}/#business` },
    url: `${site.url}/services/${s.slug}`,
  };

  return (
    <>
      <JsonLd data={ld} />
      <Breadcrumbs items={[{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]} />
      <PageTitle title={s.seoTitle} lead={s.lead} />
      <section className="section">
        <div className="wrap grid gap-12 md:grid-cols-[1fr_0.9fr]">
          <Reveal>
            <h2 className="text-3xl">What to tell us</h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-lg text-mute">
              {s.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="mt-6 max-w-xl text-lg text-mute">
              With these details we can suggest a menu and a package. You can also look at the{" "}
              <Link href="/menu" className="font-semibold text-beet underline underline-offset-4">sample menu and packages</Link> before you call.
            </p>
            <h3 className="mt-12 text-2xl">Other events we cater</h3>
            <ul className="mt-3 space-y-1 text-lg">
              {others.map((o) => (
                <li key={o.slug}><Link href={`/services/${o.slug}`} className="font-semibold text-beet underline underline-offset-4">{o.title}</Link></li>
              ))}
            </ul>
          </Reveal>
          <div className="rounded-md bg-beet p-1"><QuoteForm defaultEvent={s.eventType} /></div>
        </div>
      </section>
    </>
  );
}
