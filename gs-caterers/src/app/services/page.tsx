import PageTitle from "@/components/PageTitle";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceList from "@/components/ServiceList";
import CtaBand from "@/components/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Catering Services in Ambala Cantt",
  description: "Wedding, engagement, birthday, anniversary and party catering in Ambala Cantt by G.S Caterer & Planner.",
  path: "/services",
  keywords: ["catering services in Ambala Cantt", "party caterers Ambala", "function catering Ambala"],
});

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
      <PageTitle title="Catering services in Ambala Cantt" lead="Choose your type of event to see how we plan the food and what we need from you." />
      <ServiceList heading="Our services" />
      <CtaBand />
    </>
  );
}
