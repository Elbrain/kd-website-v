import Link from "next/link";
import type { Metadata } from "next";
import { business } from "@/data/business";
import { amenities, roomFaqs, rooms, roomsIndexable } from "@/data/rooms";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SchemaScript } from "@/components/SchemaScript";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { FaqList, SectionHeading } from "@/components/ui";
import { RoomPlan } from "@/components/RoomPlan";
import { Reveal } from "@/components/Reveal";
import { RoomCard } from "@/components/RoomCard";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = pageMetadata({
  title: "Treatment & Beauty Rooms to Rent in Blackheath | KD",
  description:
    "Three private rooms to rent in Blackheath for physios, massage and beauty therapists: 12.6–16 m², natural light, full-time, competitive rent.",
  path: "/rooms-to-rent/",
  noindex: !roomsIndexable,
});

const idealTenants = [
  "Physiotherapists",
  "Sports & massage therapists",
  "Beauty therapists",
  "Osteopaths & chiropractors",
  "Holistic & wellness therapists",
  "A quiet private office (Room C)",
];

export default function RoomsToRentPage() {
  const answered = roomFaqs.filter((f): f is { q: string; a: string } => f.a !== null);
  const askUs = roomFaqs.filter((f) => f.a === null);
  const confirmedAmenities = amenities.filter((a) => a.confirmed);
  const plannedAmenities = amenities.filter((a) => !a.confirmed);

  return (
    <>
      <SchemaScript
        schema={[
          serviceSchema({
            name: "Treatment and Beauty Rooms to Rent",
            serviceType: "Room rental",
            description:
              "Private treatment, massage and beauty rooms to rent full-time in Blackheath, London — for physiotherapists, massage therapists, beauty therapists and other practitioners.",
            path: "/rooms-to-rent/",
          }),
          faqSchema(answered),
        ]}
      />

      {/* Hero — calm, architectural mood */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6">
          <Breadcrumbs crumbs={[{ name: "Rooms to Rent", path: "/rooms-to-rent/" }]} />
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow mb-4 text-euca">For physios, massage &amp; beauty therapists · Blackheath</p>
              <h1 className="display max-w-2xl text-3xl text-ink sm:text-[2.4rem]">
                Treatment &amp; beauty rooms to rent in Blackheath
              </h1>
              <p className="mt-5 text-lg text-stone">
                Three clean, private rooms inside our Blackheath building, let full-time at
                competitive rents — ideal for physiotherapists, massage therapists and beauty
                therapists who want a professional base of their own, moments from the station.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <a href="#rooms-enquiry" className="btn btn-euca">
                  Check availability / book a viewing
                </a>
                <Link href="/rooms-to-rent/treatment-rooms/" className="btn btn-outline">
                  Treatment rooms
                </Link>
                <Link href="/rooms-to-rent/office-rooms/" className="btn btn-outline">
                  Office rooms
                </Link>
              </div>
            </div>
            <Reveal delay={140}>
              <RoomPlan rooms={rooms} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* The building */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="The building" title="A professional home, anchored by KD" />
            <p className="text-stone">
              The rooms sit inside a modern fitness and professional services building anchored by
              KD Personal Training — an established Blackheath business since{" "}
              {business.foundingYear}. That means a cared-for, professional environment with an
              active, health-minded audience passing through, and the option for aligned
              practitioners to build natural working relationships alongside the gym.
            </p>
            <p className="mt-4 text-stone">
              Location: {business.currentAddress.display}.
            </p>
            <ul className="mt-6 space-y-2.5">
              {[
                "Private, lockable rooms — not shared floors or hot desks",
                "Clean, modern finish throughout",
                "Privacy appropriate to client-facing professional work",
                "Convenient Blackheath location near the station",
                "Alongside — but operated separately from — the private gym",
              ].map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-euca" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Who they suit" title="Ideal tenants" />
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {idealTenants.map((t) => (
                <li key={t} className="border border-line bg-white px-4 py-3">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-l border-euca pl-4 text-sm text-stone">
              Suitability is subject to approval and depends on the nature of your business.
              We&apos;re building a considered, complementary community of professionals rather
              than filling rooms — tell us what you do and we&apos;ll have an honest
              conversation. Being based here puts you alongside an aligned client base, though we
              never promise referrals or guaranteed clients.
            </p>
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl border-y border-line px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="The rooms" title="Three private rooms, ready now" />
          <p className="-mt-4 mb-8 max-w-3xl text-stone">
            Two rooms on the ground floor and one on the first floor, all with natural light and
            all let full-time — so the room is yours alone, never shared on a rota. Enquire to
            check availability and arrange a viewing.
          </p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rooms.map((r) => (
              <RoomCard key={r.id} room={r} />
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="Facilities" title="Building amenities" />
        {confirmedAmenities.length > 0 && (
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {confirmedAmenities.map((a) => (
              <li key={a.id} className="border border-line bg-white px-4 py-3">
                {a.label}
              </li>
            ))}
          </ul>
        )}
        {plannedAmenities.length > 0 && (
          <>
            <p className="mb-3 mt-8 flex items-center gap-3 font-medium text-ink">
              Ask us about
            </p>
            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {plannedAmenities.map((a) => (
                <li key={a.id} className="border border-dashed border-line bg-paper px-4 py-3 text-stone">
                  {a.label}
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="mt-6 max-w-3xl text-sm text-stone">
          What&apos;s included depends on the room and the agreement, so we confirm these
          individually rather than promise them up front — ask in your enquiry or at a viewing.
        </p>
      </section>

      {/* Rental options */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="Terms" title="Full-time rooms at competitive rates" />
          <p className="max-w-3xl text-stone">
            Every room is let on a full-time basis only: the room is yours, set up the way you
            work, with no rota and no sharing. Rents are competitive for Blackheath and{" "}
            <strong className="text-ink">quoted on application</strong> — we confirm terms and
            rates directly when you enquire. Personal trainers who need hourly space can{" "}
            <Link href="/gym-rent/" className="text-euca underline">
              hire the private gym by the hour
            </Link>{" "}
            instead.
          </p>
          <div className="mt-6">
            <a href="#rooms-enquiry" className="btn btn-euca">
              Ask about pricing &amp; availability
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Room rental questions" />
        <FaqList faqs={answered} />
        {askUs.length > 0 && (
          <div className="mt-8">
            <p className="font-medium text-ink">
              Also on your mind? These depend on the room and the agreement — ask and
              we&apos;ll give you a straight answer:
            </p>
            <ul className="mt-3 grid gap-x-8 gap-y-1.5 text-stone sm:grid-cols-2">
              {askUs.map((f) => (
                <li key={f.q} className="flex gap-2.5">
                  <span aria-hidden className="mt-3 h-px w-3 shrink-0 bg-euca" />
                  {f.q}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Enquiry */}
      <section id="rooms-enquiry" className="bg-white">
        <div className="mx-auto max-w-7xl border-t border-line px-4 py-16 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <SectionHeading eyebrow="Next step" title="Enquire about a room" />
              <p className="text-stone">
                Tell us your profession, how often you&apos;d use a room and when you&apos;d like
                to start. We&apos;ll come back within one working day with availability, pricing
                details and viewing options.
              </p>
              <p className="mt-4 text-stone">
                Prefer to talk?{" "}
                <a href={`tel:${business.phone}`} className="text-euca underline">
                  {business.phoneDisplay}
                </a>{" "}
                or{" "}
                <a href={business.whatsapp} target="_blank" rel="noopener" className="text-euca underline">
                  WhatsApp
                </a>
                .
              </p>
            </div>
            <EnquiryForm mode="rooms" />
          </div>
        </div>
      </section>
    </>
  );
}
