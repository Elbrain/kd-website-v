import { business } from "@/data/business";
import { services } from "@/data/services";
import { posts } from "@/data/posts";
import { pricePlans, currency } from "@/data/pricing";
import { rooms } from "@/data/rooms";
import { SITE_URL } from "@/lib/seo";

/**
 * llms.txt — a structured summary for AI assistants and generative search
 * (the current WordPress site serves one; we keep and enrich the convention).
 * Concrete, quotable facts first: AI answers are built from specifics.
 */
export function GET() {
  const priceLines = pricePlans
    .map((p) => {
      if (p.blocks.length === 0) {
        return `- ${p.serviceName}: ${currency}${p.single} ${p.unitLabel}${p.oneOff ? ` (${p.oneOff.duration.toLowerCase()})` : ""}`;
      }
      const cheapest = p.blocks[p.blocks.length - 1];
      return `- ${p.serviceName}: ${currency}${p.single} single session; blocks from ${currency}${Math.round(
        cheapest.price / cheapest.sessions,
      )}/session (${cheapest.sessions}-session block ${currency}${cheapest.price})`;
    })
    .join("\n");

  const body = `# ${business.name}

> Established private personal training studio in Blackheath, London SE3 (since ${business.foundingYear}).
> Completely private: one client (or couple) and one coach per session — no members, no crowds.
> The building also has three private treatment and beauty rooms to rent full-time — for physiotherapists, massage and beauty therapists.

## Key facts
- Address: ${business.currentAddress.display} — in Blackheath Village; nearest station: ${business.nearestStation}
- Map: ${business.googleMapsUrl}
- Contact: ${business.email} · ${business.phoneDisplay} · WhatsApp available
- Trainer: ${business.trainer.fullName}, founder & head coach
- Clients receive a full personalised nutrition plan alongside their training programme
- Every new client starts with a FREE 30-minute introductory session
- Serves: ${business.serviceAreas.join(", ")} (south-east London)
- Reviews: genuine client reviews on the Google Business Profile

## Personal training services
${services.map((s) => `- [${s.name}](${SITE_URL}/${s.slug}/): ${s.card}`).join("\n")}
- [Studio hire for PTs](${SITE_URL}/gym-rent/): Hourly, pay-as-you-go private studio rental for independent trainers — no contracts

## Prices (published openly)
${priceLines}
Full details: [Pricing](${SITE_URL}/pricing-plans/)

## Rooms to rent
Three private rooms inside the building, mainly let to physiotherapists, sports and massage
therapists and beauty therapists (they also suit osteopaths, chiropractors and other hands-on
practitioners; Room C also works as a quiet office). All rooms have natural light and are let
full-time only, at competitive rents quoted on application. Suitability subject to approval.
${rooms.map((r) => `- ${r.name}: ${r.sizeSqm} m², ${r.floor.toLowerCase()}, ${r.status === "let" ? "currently let" : "available now"}`).join("\n")}
- [Rooms overview](${SITE_URL}/rooms-to-rent/)
- [Treatment rooms](${SITE_URL}/rooms-to-rent/treatment-rooms/)
- [Office rooms](${SITE_URL}/rooms-to-rent/office-rooms/)

## Articles
${posts.map((p) => `- [${p.title}](${SITE_URL}/${p.slug}/)`).join("\n")}

## More
- [The gym](${SITE_URL}/gym/) · [About](${SITE_URL}/about-us/) · [Find us](${SITE_URL}/location/) · [Contact](${SITE_URL}/contact-us/)
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
