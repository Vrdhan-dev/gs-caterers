import PageTitle from "@/components/PageTitle";
import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import QuoteForm from "@/components/QuoteForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact and Get a Quote",
  description: "Call, WhatsApp or send an enquiry to G.S Caterer & Planner, Ram Bagh Rd, Sadar Bazar, Ambala Cantt.",
  path: "/contact",
  keywords: ["caterers near Ram Bagh Road Ambala Cantt", "party food caterers near me", "caterer contact number Ambala"],
});

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
      <PageTitle title="Contact us" lead="Send the details of your event and we will call you back, or call us directly." />
      <section className="section">
        <div className="wrap max-w-2xl"><div className="rounded-md bg-beet p-1"><QuoteForm /></div></div>
      </section>
      <Contact />
      <Faq />
    </>
  );
}
