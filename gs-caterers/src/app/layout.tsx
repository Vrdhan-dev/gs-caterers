import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";
import { site } from "@/data/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import JsonLd from "@/components/JsonLd";

const title = "G.S Caterer & Planner | Wedding and Event Catering in Ambala Cantt";
const description =
  "Catering and event planning in Ambala Cantt for weddings, engagements, birthdays and anniversaries. Call, WhatsApp or send an enquiry for a quote.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | G.S Caterer & Planner" },
  description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: "Vrdhan Digital Marketing & PR",
  category: "Catering",
  keywords: ["caterers in Ambala Cantt", "caterers in Ambala", "wedding catering in Ambala Cantt", "event planners in Ambala", "birthday party catering in Ambala", "G.S Caterer & Planner"],
  openGraph: { title, description, url: "/", siteName: site.name, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: true },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = { themeColor: "#5A1428", width: "device-width", initialScale: 1 };

const business = {
  "@context": "https://schema.org",
  "@type": "CateringService",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  telephone: site.phone,
  priceRange: "₹₹",
  description,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.pin,
    addressCountry: "IN",
  },
  areaServed: [{ "@type": "City", name: "Ambala" }, { "@type": "City", name: "Ambala Cantt" }],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "22:00" },
  ],
  hasMap: site.mapsLink,
  sameAs: site.social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Hind:wght@400;500;600&family=Yeseva+One&display=swap" rel="stylesheet" />
        <JsonLd data={business} />
      </head>
      <body className="pb-16 md:pb-0">
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
