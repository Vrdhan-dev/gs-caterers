import PageTitle from "@/components/PageTitle";
import Breadcrumbs from "@/components/Breadcrumbs";
import Menu from "@/components/Menu";
import CtaBand from "@/components/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Menus and Packages",
  description: "Sample menus and catering packages for weddings, birthdays, anniversaries and parties in Ambala Cantt.",
  path: "/menu",
  keywords: ["catering menu Ambala", "wedding catering packages Ambala", "party food caterers near me"],
});

export default function MenuPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Menus and packages", path: "/menu" }]} />
      <PageTitle title="Menus and packages" lead="Pick a package as a starting point. We adjust the menu to your event." />
      <Menu />
      <CtaBand />
    </>
  );
}
