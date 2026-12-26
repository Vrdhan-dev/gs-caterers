import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ServiceList from "@/components/ServiceList";
import Reasons from "@/components/Reasons";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Wedding and Event Catering in Ambala Cantt",
  description: "G.S Caterer & Planner caters weddings, engagements, birthdays and anniversaries in Ambala Cantt. Call, WhatsApp or send an enquiry for a quote.",
  path: "/",
  keywords: ["caterers in Ambala Cantt", "caterers in Ambala", "event planners in Ambala", "catering and event planning Ambala", "G.S Caterer & Planner"],
});

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServiceList />
      <Reasons />
      <Menu teaser />
      <Gallery limit={3} />
      <Reviews />
      <Faq />
      <CtaBand />
    </>
  );
}
