// All website text and details live in this file.
// To change something on the website, edit it here. Items marked CONFIRM should be checked with the owner.

export const eventTypes = ["Wedding", "Engagement", "Birthday party", "Anniversary", "Other event"] as const;
export type EventType = (typeof eventTypes)[number];

export type Service = {
  slug: string;
  title: string;
  seoTitle: string;
  text: string;
  lead: string;
  points: string[];
  eventType: EventType;
  keywords: string[];
};
export type MenuCategory = { name: string; items: string[] };
export type Pack = { name: string; text: string };
export type GalleryItem = { label: string; src?: string; alt?: string };
export type Rating = { source: string; score: string; detail: string };
export type Review = { name: string; event: string; text: string };
export type Faq = { q: string; a: string };
export type NavLink = { href: string; label: string };
export type SocialLink = { label: string; href: string };

export const site = {
  name: "G.S Caterer & Planner",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com").replace(/\/$/, ""),
  phone: "+91 94160 85549",
  phoneHref: "tel:+919416085549",
  otherPhones: ["+91 94161 80063", "+91 70567 78875"],
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919416085549",
  address: {
    line1: "3475, Ram Bagh Rd, Sadar Bazar",
    line2: "Cross Road 7, near Khan Dhaba",
    city: "Ambala Cantt",
    state: "Haryana",
    pin: "133001",
  },
  // CONFIRM: opening hours differ between listings (9 AM to 10 PM, or 10 AM to 11 PM)
  hours: "Every day, 9:00 AM to 10:00 PM",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=G.S+Caterer+%26+Planner+Ambala+Cantt",
  mapsEmbed:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("G.S Caterer & Planner, 3475 Ram Bagh Rd, Sadar Bazar, Ambala Cantt, Haryana 133001") +
    "&output=embed",
  // Add your pages here, for example { label: "Instagram", href: "https://instagram.com/yourpage" }
  social: [] as SocialLink[],
};

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const services: Service[] = [
  {
    slug: "weddings", title: "Weddings", seoTitle: "Wedding Catering in Ambala Cantt", eventType: "Wedding",
    text: "Full wedding catering, from the welcome drinks to the last dessert, planned around your guest list and your rituals.",
    lead: "A wedding is several meals across several days. We plan the food for each function with you, so your guests are served well and you can focus on the family.",
    points: ["How many functions need food, for example sangeet, wedding day and reception", "The number of guests for each function", "Menu preferences, special diets and any live counters you want"],
    keywords: ["wedding catering in Ambala Cantt", "wedding caterers in Ambala"],
  },
  {
    slug: "engagements", title: "Engagements", seoTitle: "Engagement and Roka Catering in Ambala Cantt", eventType: "Engagement",
    text: "Elegant spreads for roka, sagai and engagement functions, at home or at a venue.",
    lead: "Engagement functions are smaller but just as important. We suggest a menu that fits your venue and your guest list, whether the function is at home or in a hall.",
    points: ["The date, time and venue of the function", "The approximate number of guests", "Menu preferences and your budget"],
    keywords: ["engagement and roka catering Ambala", "roka ceremony caterers Ambala"],
  },
  {
    slug: "birthday-parties", title: "Birthday parties", seoTitle: "Birthday Party Catering in Ambala Cantt", eventType: "Birthday party",
    text: "Kids’ parties and milestone birthdays, with menus that suit every age at the table.",
    lead: "From a child’s birthday to a 50th, we plan menus that work for guests of every age, with snacks, a main meal and desserts as you need them.",
    points: ["The age group of the guests", "The number of guests and the time of the party", "Any snacks, cake-time treats or counters you want"],
    keywords: ["birthday party catering in Ambala", "kids birthday party caterers Ambala"],
  },
  {
    slug: "anniversaries", title: "Anniversaries", seoTitle: "Anniversary Party Catering in Ambala Cantt", eventType: "Anniversary",
    text: "Dinners and celebrations for the family, set up and served so you can enjoy the evening.",
    lead: "Whether it is a family dinner or a large celebration, we handle the menu and the service so the hosts can spend the evening with their guests.",
    points: ["The date, venue and number of guests", "Whether you want a sit-down dinner or a buffet", "Favourite dishes you would like on the menu"],
    keywords: ["anniversary party catering Ambala"],
  },
  {
    slug: "other-events", title: "Other events", seoTitle: "Party and Function Catering in Ambala Cantt", eventType: "Other event",
    text: "Kitty parties, house functions, pujas and get-togethers of any size.",
    lead: "For kitty parties, pujas, house functions and office or community get-togethers, we plan food that suits the occasion and the size of the group.",
    points: ["The type of event and the number of guests", "The date, time and place", "Your budget and any dishes you want to include"],
    keywords: ["kitty party catering in Ambala", "house function caterers Ambala", "puja catering Ambala"],
  },
];

// CONFIRM: sample dishes. Replace with the dishes G.S Caterer & Planner actually serves.
export const menu: MenuCategory[] = [
  { name: "Starters", items: ["Paneer tikka", "Hara bhara kebab", "Veg spring rolls", "Dahi ke kebab"] },
  { name: "Main course", items: ["Dal makhani", "Shahi paneer", "Mix veg", "Kadhai paneer"] },
  { name: "Breads and rice", items: ["Butter naan", "Tandoori roti", "Jeera rice", "Veg biryani"] },
  { name: "Desserts", items: ["Gulab jamun", "Moong dal halwa", "Rasmalai", "Ice cream"] },
  { name: "Drinks and counters", items: ["Welcome drinks", "Tea and coffee", "Chaat counter", "Live tikki and jalebi"] },
];

// CONFIRM: describe your real packages. Add prices here only if you want them shown on the website.
export const packages: Pack[] = [
  { name: "Essential", text: "A focused menu for house functions and small gatherings." },
  { name: "Classic", text: "A wider spread of starters, main course and desserts for most celebrations." },
  { name: "Grand", text: "Large menus with live counters and full service for weddings and big events." },
];

// Add photos to /public/images and list them here: { label: "Wedding spreads", src: "/images/wedding-1.jpg", alt: "Wedding buffet" }
// While src is empty, a plain label tile is shown instead.
export const gallery: GalleryItem[] = [
  { label: "Wedding spreads" },
  { label: "Live counters" },
  { label: "Stage and decor" },
  { label: "Birthday setups" },
  { label: "Desserts" },
  { label: "Buffet service" },
];

export const ratings: Rating[] = [
  { source: "Justdial", score: "4.7", detail: "24 ratings" },
  { source: "Google", score: "4.2", detail: "9 reviews" },
];

// Add real customer reviews with their permission: { name: "Name", event: "Wedding", text: "..." }
export const reviews: Review[] = [];

export const reasons = [
  { title: "Food and planning together", text: "One team handles the menu, the service and the arrangements for your event." },
  { title: "Menus built around you", text: "We suggest dishes and packages that fit your guest list and your budget." },
  { title: "Local to Ambala Cantt", text: "We are based on Ram Bagh Road and cater events across the city." },
];

export const tickerItems = ["Weddings", "Engagements", "Birthday parties", "Anniversaries", "Kitty parties", "House functions", "Pujas", "Get-togethers"];

export const faqs: Faq[] = [
  { q: "How early should I book?", a: "Call us as early as you can with your event date. Wedding dates fill up first, so the earlier you tell us, the better we can plan." },
  { q: "Can the menu be changed?", a: "Yes. The packages are a starting point. We adjust the dishes to your event, your guests and your budget." },
  { q: "Do you cater small events?", a: "Yes. We cater house functions and small get-togethers as well as large weddings." },
  { q: "Which areas do you serve?", a: "We are based in Ambala Cantt and cater events across Ambala." },
  { q: "How do I get a quote?", a: "Send the quote form, call us or message us on WhatsApp with your date, number of guests and budget. We will call you back to discuss the menu." },
];

export const whatsappLink = (text = "Hello, I would like a quote for an event.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
