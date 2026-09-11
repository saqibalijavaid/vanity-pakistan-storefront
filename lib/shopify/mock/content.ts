import type {
  Benefit,
  Faq,
  MenuItem,
  ProductMetafields,
  Review,
  SizeRow,
} from "../types";

/* ---------------------------------------------------------------------------
 * Cotton Lina — editorial content
 *
 * The description paragraphs below are the real copy from vanity.pk, lightly
 * restructured for the new layout. In production each block is a Shopify
 * metafield under the `vanity` namespace, not parsed out of description HTML.
 * ------------------------------------------------------------------------- */

export const COTTON_LINA_HTML = `
<p>Cotton Lina is a comfortable and safe bra made from pure cotton. Doctors recommend it
due to the absence of underwires, which can restrict lymph vessel flow. Enjoy all-day
comfort while protecting your health.</p>

<h3>Comfort and breathability</h3>
<p>Cotton is renowned for its comfort and breathability, making it a popular choice for
everyday wear. The natural fibres allow air to circulate, which helps regulate body
temperature. Whether you're at home, running errands, or out for the day, cotton keeps
you feeling fresh. Because it is soft against the skin, it is ideal for anyone with
sensitive skin.</p>

<h3>Sustainable and eco-friendly</h3>
<p>Choosing cotton is not just a personal preference but a step toward sustainable
fashion. Cotton is biodegradable, so it doesn't contribute to landfill waste the way
synthetic fabrics do — and organic cotton farming reduces the harmful chemicals used in
conventional production.</p>

<h3>Made for every day</h3>
<p>Easy care and real durability mean you can wear your Cotton Lina for years rather
than replacing it every season. It sits comfortably under a kameez, a t-shirt or a
kurta without showing a line.</p>
`.trim();

export const COTTON_LINA_BENEFITS: Benefit[] = [
  {
    icon: "cotton",
    title: "100% pure cotton",
    body: "No synthetic blend. Natural fibres that stay soft against the skin wash after wash.",
  },
  {
    icon: "wire-free",
    title: "Completely wire-free",
    body: "No underwire to press on lymph vessels or dig in by the end of the day.",
  },
  {
    icon: "breathable",
    title: "Breathes in the heat",
    body: "Air moves through the fabric, which matters in a Karachi or Lahore summer.",
  },
  {
    icon: "support",
    title: "Full-coverage support",
    body: "A wide band and seamed cups hold their shape without compression.",
  },
  {
    icon: "skin",
    title: "Kind to sensitive skin",
    body: "Soft binding and covered seams, so there's nothing rough where it sits.",
  },
  {
    icon: "wash",
    title: "Easy to care for",
    body: "Hand wash cold, dry in the shade. It keeps its shape without special treatment.",
  },
];

export const COTTON_LINA_META: ProductMetafields = {
  subtitle: "Non-wired · Full coverage · Everyday cotton",
  fabric: "100% pure cotton",
  fit: "True to size — full coverage",
  wire: "Wire-free",
  padding: "Unpadded, seamed cups",
  closure: "Back hook and eye, adjustable straps",
  benefits: COTTON_LINA_BENEFITS,
  care: [
    "Hand wash in cold water with a mild detergent",
    "Do not bleach or wring",
    "Dry flat in the shade — direct sun fades cotton",
    "Warm iron if needed, never on the hooks",
  ],
  rating: { value: 4.8, count: 214 },
};

export const COTTON_LINA_FAQS: Faq[] = [
  {
    question: "How do I know which size to order?",
    answer:
      "Measure snugly under your bust for the band, then around the fullest part for your bust. The difference gives your cup: 1 inch is an A, 2 inches a B, 3 a C, 4 a D. So a 32 inch band with a 35 inch bust is a 32C. The size chart above has every size we carry.",
  },
  {
    question: "Is it really wire-free? Will it still support me?",
    answer:
      "Yes — there is no underwire anywhere in this bra. Support comes from the wide elasticated band and the seamed cup construction instead, which is why it holds without pressing. It is our most recommended style for all-day wear.",
  },
  {
    question: "Will it show under a fitted shirt?",
    answer:
      "The cups are seamed rather than moulded, so there is a soft seam line. Under a kameez, kurta or any fabric with body it is invisible. Under a very thin fitted t-shirt you may see the seam — Light Pad is the better choice there.",
  },
  {
    question: "What if the size is wrong when it arrives?",
    answer:
      "Exchange it. Get in touch within 7 days with the item unworn and tags on, and we will send the correct size out. Sizing is the most common reason for an exchange and we would rather you had the right fit.",
  },
  {
    question: "How should I wash it so it lasts?",
    answer:
      "Hand wash in cold water with a mild detergent, don't wring it, and dry it flat in the shade. Cotton fades in direct sun. Treated this way a Cotton Lina keeps its shape for years.",
  },
  {
    question: "Do you deliver across Pakistan?",
    answer:
      "Yes, nationwide. Delivery is free on orders over Rs 4,000, and cash on delivery is available everywhere we ship.",
  },
];

/* ---------------------------------------------------------------------------
 * Size chart
 *
 * Built from Vanity's own published method (blogs/news/bra-size-guide-how-to-
 * measure-at-home): band is the snug under-bust measurement, and each inch of
 * difference between bust and band moves you up one cup — 1" A, 2" B, 3" C,
 * 4" D. DD continues that same arithmetic at 5".
 * ------------------------------------------------------------------------- */

export const SIZE_ROWS: SizeRow[] = [
  { size: "32", underbustIn: "27 – 28", bustIn: "33 – 35", underbustCm: "69 – 71", bustCm: "84 – 89" },
  { size: "34", underbustIn: "29 – 30", bustIn: "35 – 37", underbustCm: "74 – 76", bustCm: "89 – 94" },
  { size: "36", underbustIn: "31 – 32", bustIn: "37 – 39", underbustCm: "79 – 81", bustCm: "94 – 99" },
  { size: "38", underbustIn: "33 – 34", bustIn: "39 – 41", underbustCm: "84 – 86", bustCm: "99 – 104" },
  { size: "40", underbustIn: "35 – 36", bustIn: "41 – 43", underbustCm: "89 – 91", bustCm: "104 – 109" },
  { size: "42", underbustIn: "37 – 38", bustIn: "43 – 45", underbustCm: "94 – 96", bustCm: "109 – 114" },
];

export const CUP_RULE: { cup: string; diff: string }[] = [
  { cup: "A", diff: '1" / 2.5 cm' },
  { cup: "B", diff: '2" / 5 cm' },
  { cup: "C", diff: '3" / 7.5 cm' },
  { cup: "D", diff: '4" / 10 cm' },
  { cup: "DD", diff: '5" / 12.5 cm' },
];

/* ---------------------------------------------------------------------------
 * Reviews
 *
 * Illustrative content for the demo — a real build reads these from Judge.me
 * or Loox via their app metafields. Kept realistic in tone and specific about
 * fit, because that is what actually converts on a bra PDP.
 * ------------------------------------------------------------------------- */

export const COTTON_LINA_REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Hira A.",
    city: "Lahore",
    rating: 5,
    title: "Finally something I can wear all day",
    body: "I've stopped wearing wired bras completely since buying this. No marks at the end of the day, no adjusting. Ordered 34B and the fit was exactly right.",
    date: "3 weeks ago",
    verified: true,
    variant: "34 / White / B",
  },
  {
    id: "r2",
    author: "Sana K.",
    city: "Karachi",
    rating: 5,
    title: "Perfect for summer",
    body: "The cotton actually breathes. In Karachi heat that is the whole thing. I bought white and skin and I'm going back for black.",
    date: "1 month ago",
    verified: true,
    variant: "36 / Skin / C",
  },
  {
    id: "r3",
    author: "Ayesha M.",
    city: "Islamabad",
    rating: 4,
    title: "Very comfortable, size up if between",
    body: "Really soft and no wire digging in. I was between 36 and 38 and should have taken the 38. Otherwise excellent for the price.",
    date: "1 month ago",
    verified: true,
    variant: "36 / White / C",
  },
  {
    id: "r4",
    author: "Fatima R.",
    city: "Faisalabad",
    rating: 5,
    title: "Third one I've ordered",
    body: "My mother wears these and now so do I. They wash well and keep their shape, which is more than I can say for the branded ones I was buying before.",
    date: "2 months ago",
    verified: true,
    variant: "40 / Skin / D",
  },
  {
    id: "r5",
    author: "Nimra S.",
    city: "Multan",
    rating: 5,
    title: "Good support without underwire",
    body: "I was worried a wire-free bra wouldn't hold but the band is wide and firm. Wearing it under a kameez, nothing shows.",
    date: "2 months ago",
    verified: true,
    variant: "38 / Black / DD",
  },
  {
    id: "r6",
    author: "Zoya H.",
    city: "Rawalpindi",
    rating: 4,
    title: "Soft on sensitive skin",
    body: "I react to synthetic fabric and this has been completely fine. Straps are adjustable and don't slip.",
    date: "3 months ago",
    verified: true,
    variant: "32 / White / A",
  },
];

/** Rating distribution shown next to the average. Sums to the 214 count. */
export const RATING_BREAKDOWN = [
  { stars: 5, count: 168 },
  { stars: 4, count: 33 },
  { stars: 3, count: 9 },
  { stars: 2, count: 3 },
  { stars: 1, count: 1 },
];

/* ---------------------------------------------------------------------------
 * Navigation — mirrors the live vanity.pk menu structure
 * ------------------------------------------------------------------------- */

export const MAIN_MENU: MenuItem[] = [
  {
    title: "Shop by style",
    url: "/collections/all",
    items: [
      { title: "Padded & T-Shirt Bras", url: "/collections/padded-t-shirt" },
      { title: "Daily Comfort Bras", url: "/collections/daily-comfort" },
      { title: "Fancy & Lace Bras", url: "/collections/fancy-lace" },
      { title: "Full Support Bras", url: "/collections/full-support" },
    ],
  },
  {
    title: "Shop by fabric",
    url: "/collections/all",
    items: [
      { title: "Cotton", url: "/collections/cotton" },
      { title: "Nylon", url: "/collections/nylon" },
    ],
  },
  { title: "Budget Store", url: "/collections/under-1000" },
  { title: "Size Guide", url: "/pages/size-guide" },
];

export const FOOTER_MENUS: { title: string; items: MenuItem[] }[] = [
  {
    title: "Shop",
    items: [
      { title: "All bras", url: "/collections/all" },
      { title: "Daily comfort", url: "/collections/daily-comfort" },
      { title: "Padded & T-shirt", url: "/collections/padded-t-shirt" },
      { title: "Full support", url: "/collections/full-support" },
      { title: "Under Rs 1,000", url: "/collections/under-1000" },
    ],
  },
  {
    title: "Help",
    items: [
      { title: "How to measure", url: "/pages/size-guide" },
      { title: "Delivery", url: "/pages/delivery" },
      { title: "Exchanges & refunds", url: "/pages/refund-policy" },
      { title: "Track your order", url: "/pages/track" },
      { title: "FAQ", url: "/pages/faq" },
    ],
  },
  {
    title: "About",
    items: [
      { title: "Our story", url: "/pages/about" },
      { title: "Contact us", url: "/pages/contact" },
      { title: "Privacy policy", url: "/pages/privacy" },
      { title: "Terms of service", url: "/pages/terms" },
    ],
  },
];

/* ---------------------------------------------------------------------------
 * Homepage merchandising
 * ------------------------------------------------------------------------- */

export const CATEGORY_TILES = [
  {
    title: "Daily Comfort",
    copy: "Wire-free cotton for every day",
    href: "/collections/daily-comfort",
    handle: "cotton-lin",
  },
  {
    title: "Padded & T-Shirt",
    copy: "Smooth lines under everything",
    href: "/collections/padded-t-shirt",
    handle: "light-pad",
  },
  {
    title: "Full Support",
    copy: "Structured, up to a 50 band",
    href: "/collections/full-support",
    handle: "star-plus",
  },
  {
    title: "Fancy & Lace",
    copy: "For when you want to feel it",
    href: "/collections/fancy-lace",
    handle: "leeza",
  },
];

export const VALUE_PROPS = [
  { title: "Free delivery over Rs 4,000", body: "Nationwide, on every order above four thousand." },
  { title: "Cash on delivery", body: "Pay when it reaches your door, anywhere in Pakistan." },
  { title: "7-day exchange", body: "Wrong size? Send it back unworn and we'll swap it." },
  { title: "Sizes 32 to 50", body: "A real range, in cups A through DD." },
];
