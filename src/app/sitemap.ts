import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { services } from "@/data/services";
import { posts } from "@/data/posts";
import { roomsIndexable } from "@/data/rooms";

/**
 * `lastModified` is the date a page's content last meaningfully changed —
 * NOT the build time. Stamping every URL with "now" on each deploy teaches
 * search engines to ignore the field. Update a date here when you change that
 * page's copy, prices, address or structured data.
 */
const SERVICES_UPDATED = "2026-12-02"; // services.ts / faqs.ts / pricing.ts / price schema

export default function sitemap(): MetadataRoute.Sitemap {
  // The blog index changes whenever a post is published or revised.
  const blogUpdated = posts.reduce(
    (latest, p) => (p.dateModified > latest ? p.dateModified : latest),
    "2026-01-01",
  );

  const staticPaths = [
    { path: "/", priority: 1.0, updated: "2026-12-02" },
    { path: "/personal-training/", priority: 0.9, updated: "2026-11-05" },
    { path: "/gym/", priority: 0.8, updated: "2026-12-02" },
    { path: "/gym-rent/", priority: 0.7, updated: "2026-12-02" },
    { path: "/pricing-plans/", priority: 0.8, updated: "2026-12-02" },
    { path: "/results/", priority: 0.6, updated: "2026-08-07" },
    { path: "/about-us/", priority: 0.7, updated: "2026-08-07" },
    { path: "/location/", priority: 0.6, updated: "2026-12-02" },
    { path: "/contact-us/", priority: 0.8, updated: "2026-11-05" },
    { path: "/blog/", priority: 0.6, updated: blogUpdated },
    { path: "/privacy-policy/", priority: 0.2, updated: "2026-08-07" },
    { path: "/terms/", priority: 0.2, updated: "2026-12-02" },
    { path: "/cookie-policy/", priority: 0.2, updated: "2026-08-07" },
  ];

  const roomsPaths = roomsIndexable
    ? [
        { path: "/rooms-to-rent/", priority: 0.9, updated: "2026-12-02" },
        { path: "/rooms-to-rent/treatment-rooms/", priority: 0.8, updated: "2026-12-02" },
        { path: "/rooms-to-rent/office-rooms/", priority: 0.8, updated: "2026-12-02" },
      ]
    : [];

  return [
    ...[...staticPaths, ...roomsPaths].map((p) => ({
      url: `${SITE_URL}${p.path}`,
      lastModified: new Date(p.updated),
      priority: p.priority,
    })),
    ...services.map((s) => ({
      url: `${SITE_URL}/${s.slug}/`,
      lastModified: new Date(SERVICES_UPDATED),
      priority: 0.9,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/${p.slug}/`,
      lastModified: new Date(p.dateModified),
      priority: 0.5,
    })),
  ];
}
