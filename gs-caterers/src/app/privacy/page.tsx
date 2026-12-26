import PageTitle from "@/components/PageTitle";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How G.S Caterer & Planner uses the details you send through the website.",
  path: "/privacy",
  noindex: true,
});

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Privacy policy", path: "/privacy" }]} />
      <PageTitle title="Privacy policy" />
      <section className="section">
        <div className="wrap max-w-2xl space-y-5 text-lg text-mute">
          <p>When you send an enquiry through this website, we collect your name, phone number, event details and, if you give it, your email address.</p>
          <p>We use these details only to reply to your enquiry and to plan your event. We do not sell them or share them with anyone outside {site.name}, except the email and storage services we use to receive your enquiry.</p>
          <p>If you give an email address, we send you one confirmation message. We do not send marketing emails unless you ask for them.</p>
          <p>The website may use Google Analytics to count visits. It does not collect your name or phone number.</p>
          <p>To ask us to delete your details, call {site.phone}.</p>
        </div>
      </section>
    </>
  );
}
