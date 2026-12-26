import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <PageTitle title="We could not find that page" lead="The address may be wrong, or the page may have moved." />
      <section className="section">
        <div className="wrap flex flex-wrap gap-3">
          <Link href="/" className="btn btn-beet">Go to the home page</Link>
          <Link href="/contact#quote" className="btn btn-gold">Get a quote</Link>
        </div>
      </section>
    </>
  );
}
