import PageTitle from "@/components/PageTitle";
import Breadcrumbs from "@/components/Breadcrumbs";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Photo Gallery",
  description: "Photos of weddings, parties, live counters and food from G.S Caterer & Planner, Ambala Cantt.",
  path: "/gallery",
  keywords: ["wedding catering photos Ambala", "catering gallery Ambala Cantt"],
});

export default function GalleryPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Gallery", path: "/gallery" }]} />
      <PageTitle title="From our events" lead="Food, setups and celebrations we have catered in Ambala." />
      <Gallery />
      <CtaBand />
    </>
  );
}
