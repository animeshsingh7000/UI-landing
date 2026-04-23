export const FRAMES_PATH = "/frames";
export const FRAME_COUNT = 240;
export const FRAME_EXT = "jpg" as const;

export const LANG = "en-US";
export const BRAND_NAME = "Atelier";
export const BRAND_TAGLINE = "Built for what's next";
export const LOGO_PATH = "/logo.svg";

export const NAV_ITEMS = [
  { label: "Work", href: "#services" },
  { label: "Why", href: "#pourquoi" },
  { label: "Process", href: "#process" },
  { label: "Stories", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const CTA_LABEL = "Get Started";
export const CTA_HREF = "#cta";

export const HERO_HEADLINE = "Move, quietly.";
export const HERO_SUB = "One move. Zero friction. Crafted by a team that treats every box like a first edition.";
export const HERO_CTA_PRIMARY = "Start now";
export const HERO_CTA_SECONDARY = "Watch film";

export const PARTNERS = ["Christie's", "Sotheby's", "Piaget", "Aesop", "Loro Piana", "A24"];

export const SERVICES = [
  {
    icon: "Truck",
    title: "Full-service moves",
    body: "Studios to penthouses. White-glove crews, climate-lined trucks, GPS-tracked routes, predictable arrival windows.",
  },
  {
    icon: "Package",
    title: "Museum-grade packing",
    body: "Custom crates, acid-free wraps, condition reports. Your Eames chair arrives the way it left.",
  },
  {
    icon: "Warehouse",
    title: "Climate storage",
    body: "22C, 55% RH, 24/7 monitored vaults in Geneva and Zurich. Monthly, seasonal, indefinite.",
  },
  {
    icon: "Globe",
    title: "International logistics",
    body: "Customs, carnets, bonded warehousing. Door-to-door across 48 countries, one contact.",
  },
  {
    icon: "Building2",
    title: "Corporate relocations",
    body: "After-hours office moves. Server migrations, ergonomic reinstalls, zero downtime.",
  },
  {
    icon: "Sparkles",
    title: "Concierge & bespoke",
    body: "Private viewings, art installations, wine cellars. Tell us the dream, we solve the logistics.",
  },
];

export const REASONS = [
  {
    icon: "ShieldCheck",
    title: "Fully insured",
    body: "Up to CHF 5M per move, Lloyd's underwritten. Claims settled in under ten days, not ten months.",
  },
  {
    icon: "Clock",
    title: "On time, to the minute",
    body: "We hit arrival windows down to the quarter hour. Late deliveries refund the move; we rarely pay.",
  },
  {
    icon: "Leaf",
    title: "Carbon-balanced",
    body: "Electric fleet in-city, biodiesel long-haul, reforestation for every kilogram offset at origin.",
  },
  {
    icon: "Award",
    title: "Swiss Moving certified",
    body: "ISO 9001, FEDEMAC accredited, BAR International. Audited, credentialed, and quietly proud of it.",
  },
];

export const PROCESS_STEPS = [
  {
    n: "1",
    title: "Brief",
    body: "A twenty-minute walkthrough, on-site or on video. We map the inventory, the access points, the quirks.",
  },
  {
    n: "2",
    title: "Plan",
    body: "A fixed quote in twenty-four hours. Crew size, route, timeline, and a named project lead for the whole move.",
  },
  {
    n: "3",
    title: "Move",
    body: "Crew arrives pressed, packed, prepared. You get live tracking and one number to call. No surprises.",
  },
  {
    n: "4",
    title: "Settle",
    body: "Unpacking, assembly, art hanging, packaging removal. We leave the way we found it — only better.",
  },
];

export const STATS = [
  { value: "2500+", label: "Moves completed" },
  { value: "98%", label: "Client satisfaction" },
  { value: "24h", label: "Quote turnaround" },
  { value: "15", label: "Years in trade" },
];

export const STATS_BG_VIDEO =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

export const TESTIMONIALS = [
  {
    quote:
      "They moved a forty-piece ceramics collection across three countries without a single chip. I've used five firms before Atelier; none came close.",
    name: "Camille Rochat",
    role: "Gallery director, Geneva",
  },
  {
    quote:
      "Our entire studio, three floors, packed on Friday, reinstalled by Monday morning. We didn't lose a single hour of billable work.",
    name: "Yusuf Haddad",
    role: "Founding partner, Maison 03",
  },
  {
    quote:
      "I've been moved by Atelier four times in eight years. Each one was better than the last. That's not marketing — that's a habit.",
    name: "Sophia Marchetti",
    role: "Private client, Zurich",
  },
  {
    quote:
      "The crew treated my father's piano like their own. It arrived two thousand kilometers later, still in tune. Somehow.",
    name: "Elias Weber",
    role: "Conductor",
  },
  {
    quote:
      "Predictable quote, predictable arrival, predictable invoice. In moving, predictable is the whole product.",
    name: "Nadia Akhtar",
    role: "COO, Meridian Capital",
  },
  {
    quote:
      "They showed up with white gloves and walked out having swept my floors. I kept waiting for the catch. There wasn't one.",
    name: "Louis Perrin",
    role: "Collector",
  },
];

export const FAQ_ITEMS = [
  {
    q: "How far in advance should I book?",
    a: "For most moves, two to three weeks is ideal. International relocations and peak-season dates (June, September) fill six to eight weeks out. We keep a small concierge window for urgent requests — call and we'll find a way.",
  },
  {
    q: "Is my quote binding?",
    a: "Yes. Once we walk the space — in person or over video — the quote we send is the price you pay. No day-of surprises, no fuel surcharges, no overtime creep. If the scope changes, you approve the change before work continues.",
  },
  {
    q: "What's covered by insurance?",
    a: "Every move is covered up to CHF 5M, Lloyd's underwritten, with a zero-deductible option for high-value items. Fine art, musical instruments, and antiques are appraised and scheduled individually before pickup.",
  },
  {
    q: "Do you store items between moves?",
    a: "Yes. Our Geneva and Zurich vaults are climate-controlled, 24/7 monitored, and billed monthly with no minimum term. Transfer-out is free when we also handle the onward move.",
  },
  {
    q: "Can you handle international moves?",
    a: "We operate door-to-door in 48 countries, with customs brokerage, carnets, bonded storage, and destination services handled by a single project lead. No four-email handoffs.",
  },
  {
    q: "What about sustainability?",
    a: "Our in-city fleet is fully electric, long-haul runs on HVO biodiesel, and we retire recycled moving materials at end of life. Every move is tonne-for-tonne carbon-offset via verified reforestation.",
  },
];

export const CTA_BG_VIDEO =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4";
export const CTA_HEADLINE = "Ready to move?";
export const CTA_SUB = "One call. One plan. One move done beautifully.";

export const FOOTER_LINKS = [
  { label: "Imprint", href: "/legal/imprint" },
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Terms", href: "/legal/terms" },
  { label: "Contact", href: "mailto:hello@atelier.move" },
];

export const COPYRIGHT = `© ${new Date().getFullYear()} Atelier. All rights reserved.`;
