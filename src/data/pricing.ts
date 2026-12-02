/**
 * Published pricing — confirmed by the owner on 1 December 2026, when the
 * studio at 35 Montpelier Vale opened (replaces the April 2026 price list).
 * Prices also appear in prose in faqs.ts and posts.ts — update those too.
 */

export interface PricePlan {
  serviceSlug: string;
  serviceName: string;
  unitLabel: string; // "per session"
  single: number;
  blocks: { sessions: number; price: number }[];
  note?: string;
  /**
   * One-off consultation — priced as a single flat fee (`single`), rendered
   * without the per-session block table. When set, `blocks` is empty.
   */
  oneOff?: { duration: string; blurb: string; ctaLabel: string; ctaHref: string };
}

export const currency = "£";

export const pricePlans: PricePlan[] = [
  {
    serviceSlug: "1-to-1-training",
    serviceName: "1 to 1 Training",
    unitLabel: "per session",
    single: 85,
    blocks: [
      { sessions: 5, price: 425 },
      { sessions: 8, price: 640 },
      { sessions: 10, price: 750 },
    ],
  },
  {
    serviceSlug: "couples-training",
    serviceName: "Couples Training",
    unitLabel: "per session (for two)",
    single: 105,
    blocks: [
      { sessions: 5, price: 525 },
      { sessions: 8, price: 800 },
      { sessions: 10, price: 950 },
    ],
    note: "Price covers both of you — from £47.50 each per session on a 10-session block.",
  },
  {
    serviceSlug: "sport-rehabilitation",
    serviceName: "Sport Rehabilitation",
    unitLabel: "per session",
    single: 85,
    blocks: [
      { sessions: 5, price: 425 },
      { sessions: 8, price: 640 },
      { sessions: 10, price: 750 },
    ],
  },
  {
    serviceSlug: "movement-pain-consultation",
    serviceName: "Movement & Pain Consultation",
    unitLabel: "one-off consultation",
    single: 300,
    blocks: [],
    oneOff: {
      duration: "One-off session, up to 2 hours",
      blurb:
        "A private, in-depth session for anyone experiencing muscle or joint discomfort, stiffness or restricted movement. Includes strength and mobility checks, guided exercises, practical advice and a personalised written training programme.",
      ctaLabel: "Book your consultation",
      ctaHref: "/contact-us/",
    },
  },
  {
    serviceSlug: "fitness-for-50",
    serviceName: "Fitness for 50+",
    unitLabel: "per session",
    single: 85,
    blocks: [
      { sessions: 5, price: 425 },
      { sessions: 8, price: 640 },
      { sessions: 10, price: 750 },
    ],
  },
  {
    serviceSlug: "perimenopause-training",
    serviceName: "Perimenopause Training",
    unitLabel: "per session",
    single: 85,
    blocks: [
      { sessions: 5, price: 425 },
      { sessions: 8, price: 640 },
      { sessions: 10, price: 750 },
    ],
  },
];

/** Details never published on the old site — rendered as "ask us" not fact. */
export const pricingNotes = [
  "Every new client starts with a free 30-minute introductory session.",
  "Session length, block validity and payment options: contact us and we'll talk you through it.", // TODO_CONFIRM_SESSION_TERMS
];
