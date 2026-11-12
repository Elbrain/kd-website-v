import type { Metadata } from "next";
import { business } from "@/data/business";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || business.domain;

/** A site photo to use as the share image (same shape as SiteImage). */
interface SharePhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
}

interface PageMeta {
  title: string;
  description: string;
  path: string; // with leading + trailing slash, e.g. "/1-to-1-training/"
  /** Page-specific share photo; falls back to the branded default card. */
  ogImage?: SharePhoto;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

const OG_WIDTH = 1200;

/**
 * Share-image descriptor. Photos go through the image optimiser at 1200px
 * wide so previews stay light (some sources are 500KB+); crawlers that don't
 * advertise AVIF/WebP get the original JPEG format back. The optimiser never
 * upscales, so the declared size is capped at the source width.
 */
function shareImage(photo?: SharePhoto) {
  if (!photo) {
    return { url: "/og-default.png", width: OG_WIDTH, height: 630, alt: business.name };
  }
  const width = Math.min(OG_WIDTH, photo.width);
  return {
    // Trailing slash matches `trailingSlash: true` — no redirect hop for crawlers.
    url: `/_next/image/?url=${encodeURIComponent(photo.src)}&w=${OG_WIDTH}&q=75`,
    width,
    height: Math.round((width * photo.height) / photo.width),
    alt: photo.alt,
  };
}

export function pageMetadata({
  title,
  description,
  path,
  ogImage,
  noindex = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMeta): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = shareImage(ogImage);
  return {
    // absolute: page titles are complete — don't apply the layout template
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      locale: "en_GB",
      type,
      images: [image],
      ...(type === "article" && publishedTime
        ? { publishedTime, modifiedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
