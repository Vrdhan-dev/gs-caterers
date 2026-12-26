import PageTitle from "@/components/PageTitle";
import Breadcrumbs from "@/components/Breadcrumbs";
import About from "@/components/About";
import Reasons from "@/components/Reasons";
import Reviews from "@/components/Reviews";
import CtaBand from "@/components/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us",
  description: "About G.S Caterer & Planner, a caterer and event planner in Ambala Cantt, Haryana.",
  path: "/about",
  keywords: ["event planners in Ambala", "caterers in Ambala Cantt", "G.S Caterer & Planner"],
});

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
      <PageTitle title="About G.S Caterer & Planner" />
      <About />
      <Reasons />
      <Reviews />
      <CtaBand />
    </>
  );
}
