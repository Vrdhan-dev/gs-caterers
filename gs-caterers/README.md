# G.S Caterer & Planner Website

A fast, multi-page website for G.S Caterer & Planner, a catering and event planning business in Ambala Cantt, Haryana. It is built to bring in enquiries: visitors can call, message on WhatsApp or send a quote request that reaches the owner by email.

Built with **Next.js** (App Router), **TypeScript**, **Tailwind CSS**, **Motion** for animation and **Node.js** with SMTP for email. Website by Vrdhan Digital Marketing & PR.

## Contents

- [Features](#features)
- [Pages](#pages)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Changing the content](#changing-the-content)
- [How the enquiry form works](#how-the-enquiry-form-works)
- [SEO](#seo)
- [Animations](#animations)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Launch checklist](#launch-checklist)
- [Troubleshooting](#troubleshooting)

## Features

- Multi-page website with a separate page for each type of event
- Written in strict TypeScript, with the form checks shared between the browser and the server
- Quote form that emails the owner, emails the customer a confirmation and can save every enquiry in a Google Sheet
- Call and WhatsApp buttons, with a fixed Call and WhatsApp bar on phones
- Search engine setup: page titles and descriptions, share images, structured data, sitemap and robots file
- Scroll and hover animations that switch off for visitors who prefer reduced motion
- Mobile-first layout, keyboard and screen reader friendly, with a skip link and visible focus
- All text, menu, packages and contact details kept in one file, so they are easy to change

## Pages

| Address | Page |
|---|---|
| `/` | Home: quote form, events, menu preview, gallery preview, ratings, FAQ |
| `/services` | All services |
| `/services/weddings` | Wedding catering |
| `/services/engagements` | Engagement and roka catering |
| `/services/birthday-parties` | Birthday party catering |
| `/services/anniversaries` | Anniversary catering |
| `/services/other-events` | Kitty parties, pujas, house functions |
| `/menu` | Menus and packages |
| `/gallery` | Photo gallery |
| `/about` | About, reasons to choose us, ratings |
| `/contact` | Quote form, address, map link, hours, FAQ |
| `/privacy` | Privacy policy |

## Tech stack

| Part | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript, strict mode |
| Styling | Tailwind CSS 3 |
| Animation | Motion (`motion/react`) and CSS animations |
| Email | Nodemailer (any SMTP provider) |
| Fonts | Yeseva One and Hind from Google Fonts |
| Hosting | Vercel or any host that runs Node.js |

Node.js 20.9 or newer is required.

## Getting started

```bash
# 1. Install the packages
npm install

# 2. Create your settings file and fill it in (see the next section)
cp .env.example .env.local

# 3. Start the development server
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site with live reload |
| `npm run build` | Makes the production build |
| `npm start` | Runs the production build |
| `npm run typecheck` | Checks the TypeScript without building |

With no email settings, the form still works in development: the enquiry is printed in the terminal instead of being emailed. In production it needs email or the Google Sheet to be set up, and shows an error with the phone number if neither is.

## Environment variables

Put these in `.env.local` on your computer, and in the hosting settings when you deploy. Never commit `.env.local` to GitHub.

| Variable | Needed | What it is |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes, for launch | The final address, for example `https://www.gscaterers.in`. Used for the sitemap, canonical links and share previews |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Yes | WhatsApp number with country code, digits only, for example `919416085549` |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics measurement ID such as `G-XXXXXXXXXX` |
| `ENQUIRY_TO_EMAIL` | Yes, for email | The address that receives enquiries |
| `SMTP_HOST` | Yes, for email | Mail server, for example `smtp.gmail.com` |
| `SMTP_PORT` | Yes, for email | `465` (secure) or `587` |
| `SMTP_USER` | Yes, for email | The login of the sending mailbox |
| `SMTP_PASS` | Yes, for email | Its password or app password |
| `MAIL_FROM` | No | The sender shown on emails, for example `"G.S Caterer & Planner <no-reply@gscaterers.in>"`. Defaults to `SMTP_USER` |
| `AUTO_REPLY` | No | Set to `off` to stop the confirmation email to customers. On by default |
| `GOOGLE_SHEET_WEBHOOK_URL` | No | Address of the Google Apps Script that saves enquiries in a sheet |
| `GOOGLE_SITE_VERIFICATION` | No | The verification code from Google Search Console, added to every page |

`NEXT_PUBLIC_` variables are visible in the browser and are **fixed when the site is built**, so set them before `npm run build` (or before the deploy on Vercel). Change one and you must build again. This includes `NEXT_PUBLIC_SITE_URL`, which the sitemap and robots.txt use. The other variables stay on the server and are read when the site runs.

## Changing the content

Almost everything on the website is in **`src/data/site.ts`**. Open it, change the text and save.

| To change | Edit in `src/data/site.ts` |
|---|---|
| Phone numbers, address, opening hours, map link | `site` |
| Event types in the form | `eventTypes` |
| Service pages and their text | `services` |
| Menu dishes | `menu` |
| Packages | `packages` |
| Gallery photos | `gallery` |
| Ratings shown on the site | `ratings` |
| Customer reviews | `reviews` |
| Social media links | `site.social` |
| FAQ | `faqs` |
| Menu links in the header | `navLinks` |

Lines marked `CONFIRM` in that file are sample content. Check them with the owner before launch.

### Add photos to the gallery

1. Copy the images into `public/images`, for example `wedding-1.jpg`. Use JPG or WebP, about 1600 pixels wide.
2. In `gallery`, set the `src` and `alt` of an item:

```js
{ label: "Wedding spreads", src: "/images/wedding-1.jpg", alt: "Wedding buffet with live counters" }
```

Items with an empty `src` show a plain label tile.

### Add customer reviews

Add real reviews, with the customer's permission, to `reviews`:

```js
export const reviews = [
  { name: "Customer name", event: "Wedding", text: "What the customer said." },
];
```

### Add a new service page

Add one more entry to `services`. The page, the menu links, the sitemap and the home list update by themselves:

```js
{
  slug: "corporate-events",
  title: "Corporate events",
  seoTitle: "Corporate Event Catering in Ambala Cantt",
  text: "Short line shown in lists.",
  lead: "Opening paragraph of the page.",
  points: ["First thing to tell us", "Second thing", "Third thing"],
  eventType: "Other event",
  keywords: ["corporate event catering Ambala"],
}
```

Set `eventType` to one of the values in `eventTypes` and the form on that page preselects it. Add `keywords` for the page too. TypeScript will point out any missing field.

## How the enquiry form works

1. The visitor fills in the form. The browser checks the fields.
2. The form sends the details to `/api/enquiry` (`src/app/api/enquiry/route.ts`), which checks them again on the server.
3. The server emails the owner at `ENQUIRY_TO_EMAIL`. The reply-to is the customer's email, if they gave one.
4. If the customer gave an email address, they get a confirmation email.
5. If `GOOGLE_SHEET_WEBHOOK_URL` is set, the enquiry is also added to a Google Sheet.
6. The visitor sees a thank-you message with a WhatsApp button.

Protection against spam: a hidden field that only bots fill, a limit of 5 enquiries per 10 minutes for each visitor, limits on the length of every field, and removal of line breaks from names so they cannot be used to inject email headers. The enquiry counts as sent if either the email or the Google Sheet save works.

### Set up the email

**With Gmail**

1. Turn on 2-step verification for the Google account.
2. Create an app password in the Google account security settings.
3. Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER` to the Gmail address and `SMTP_PASS` to the app password.

**With a business mailbox on the domain**

Use the SMTP details from the hosting or email provider, and set `MAIL_FROM` to an address on the same domain. This keeps emails out of the spam folder.

**Test it**

1. Fill in `.env.local`, run `npm run build` and `npm start`.
2. Open `/contact`, send an enquiry with your own email address.
3. You should receive the owner email at `ENQUIRY_TO_EMAIL` and a confirmation at your own address.

If nothing arrives, look in the terminal for a line starting with `Enquiry delivery failed`. It gives the reason, usually a wrong password or port.

### Save enquiries in a Google Sheet (optional)

1. Create a Google Sheet with this header row in row 1: `receivedAt, name, phone, email, eventType, eventDate, guests, message`.
2. Open Extensions, then Apps Script, and paste:

```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([
    d.receivedAt, d.name, d.phone, d.email, d.eventType, d.eventDate, d.guests, d.message,
  ]);
  return ContentService.createTextOutput("ok");
}
```

3. Choose Deploy, then New deployment. Type: Web app. Execute as: Me. Who has access: Anyone.
4. Copy the web app address into `GOOGLE_SHEET_WEBHOOK_URL`.

## SEO

What is already done:

- A title, description, canonical address and keywords for every page, set in each page file with the helper in `src/lib/seo.ts`
- Open Graph and Twitter share cards, with a generated share image (`src/app/opengraph-image.tsx`)
- Structured data: `CateringService` for the business, `Service` for each service page, `FAQPage` and `BreadcrumbList`
- `sitemap.xml` and `robots.txt`, generated from the page list in `src/app/sitemap.ts` and `src/app/robots.ts`. The robots file blocks `/api/` and points to the sitemap. The privacy page is set to `noindex` and is left out of the sitemap
- Security headers and long caching for static files, set in `next.config.ts`
- One main heading on every page, descriptive links, image alt text, fast loading and a mobile layout

To change the keywords or description of a page, edit the `pageMeta({...})` call at the top of its `page.tsx` file.

What to do after launch:

1. Add the site to Google Search Console and submit `https://your-domain/sitemap.xml`.
2. Put the website address on the Google Business Profile, and keep the name, address and phone number the same as on the website.
3. Ask happy customers for Google reviews.
4. Add real photos with descriptive alt text to the gallery.

## Animations

- The hero text fades in line by line, and a dashed plate pattern turns slowly behind it (CSS).
- A ticker of events scrolls under the hero and pauses on hover (CSS).
- Sections, lists and cards fade in and lift as they scroll into view, with a small delay between neighbours. This is the `Reveal` component in `src/components/Reveal.tsx`, built on Motion. Wrap anything in `<Reveal>` to animate it, or use `<Reveal as="li" delay={0.1}>`.
- The active page in the menu has a sliding underline, and the phone menu opens and closes smoothly (`Header.tsx`).
- Buttons, cards and gallery tiles react on hover, and the form shows an animated tick when an enquiry is sent (CSS).

Content that is already on screen when a page opens is never hidden, and all content is in the page HTML for search engines. Every animation stops for visitors who have turned on reduced motion in their device settings. The CSS animations are at the end of `src/app/globals.css`.

## Project structure

```
gs-caterer-planner-website/
├── public/
│   └── images/                   Your photos go here
├── src/
│   ├── app/
│   │   ├── layout.tsx            Header, footer, fonts, business structured data
│   │   ├── page.tsx              Home
│   │   ├── services/             Services list and [slug] service pages
│   │   ├── menu/  gallery/  about/  contact/  privacy/
│   │   ├── api/enquiry/route.ts  Form handler
│   │   ├── sitemap.ts  robots.ts  manifest.ts  opengraph-image.tsx
│   │   ├── not-found.tsx         Custom 404 page
│   │   └── globals.css           Styles and CSS animations
│   ├── components/               Header, Hero, QuoteForm, Reveal, Menu, Gallery, Faq and the rest
│   ├── data/site.ts              All the website's text and details, with types
│   └── lib/
│       ├── seo.ts                Title, description and breadcrumb helpers
│       ├── validation.ts         Form checks, shared by the browser and the server
│       ├── mailer.ts             Emails to the owner and the customer, Google Sheet save
│       ├── env.ts                Reads the email settings
│       └── rate-limit.ts         Limit on enquiries for each visitor
├── .env.example                  List of settings
├── next.config.ts                Security headers and caching
├── tailwind.config.ts            Colors and fonts
├── tsconfig.json
└── package.json
```

### Colors and fonts

Set in `tailwind.config.ts`: beet `#5A1428`, deep beet `#3E0C1B`, marigold `#F4A300`, rose tint, pistachio tint and ink. Headings use Yeseva One and body text uses Hind.

## Deployment

### Vercel (recommended)

1. Push the code to a GitHub repository.
2. In Vercel choose Add New Project and import the repository.
3. Under Environment Variables, add the values from `.env.example`.
4. Deploy. The site is live on a `vercel.app` address.
5. Under Settings, then Domains, add the domain and set the DNS records that Vercel shows at the domain provider. The SSL certificate is added automatically.
6. Set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.

### Another Node host or a VPS

```bash
npm install
npm run build
npm start        # listens on port 3000, set PORT to change it
```

Put a reverse proxy such as Nginx in front for the domain and SSL. The form needs the Node server, so it cannot run as a plain static export.

The form limit of 5 enquiries per 10 minutes is kept in memory. It resets when the server restarts, and on hosts that run several copies of the site each copy counts on its own.

## Launch checklist

- [ ] Menu dishes and packages checked with the owner
- [ ] Opening hours confirmed
- [ ] Real photos added to the gallery
- [ ] Real customer reviews added, with permission
- [ ] Social media links added
- [ ] Email settings filled in and a test enquiry received
- [ ] Google Sheet saving set up, if wanted
- [ ] `NEXT_PUBLIC_SITE_URL` set to the final domain
- [ ] Domain connected and SSL working
- [ ] Sitemap submitted in Google Search Console
- [ ] Website address added to the Google Business Profile
- [ ] Google Analytics ID added, if wanted

## Troubleshooting

| Problem | What to check |
|---|---|
| The form says "We could not send your enquiry" | The email settings. Look for `Enquiry delivery failed` in the server logs |
| Emails go to spam | Send from an address on your own domain and set `MAIL_FROM` to it. Ask the email provider to set up SPF and DKIM |
| Gmail refuses the login | Use an app password, not the normal password, and keep 2-step verification on |
| Share previews or the sitemap show a wrong address | Set `NEXT_PUBLIC_SITE_URL` and redeploy |
| WhatsApp button opens the wrong chat | Check `NEXT_PUBLIC_WHATSAPP_NUMBER`: country code first, digits only |
| A change in `site.ts` does not show | Stop and restart `npm run dev`, or rebuild with `npm run build` |

## Support

Website by Vrdhan Digital Marketing & PR, Kanwala Road, Ambala City, Haryana 134005. Web: www.vrdhan.co. Email: vrdhan.co@gmail.com.
