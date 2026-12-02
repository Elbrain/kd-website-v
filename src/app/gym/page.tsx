import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { business } from "@/data/business";
import { gymGallery, gymPhotos, images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { GymGallery } from "@/components/GymGallery";
import { SectionHeading, TrialCta } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "The Private Gym in Blackheath | KD Personal Training",
  description:
    "Inside KD's private gym in Blackheath: a rig with power rack, smith machine and cables, free weights, air bike, rower and treadmill. One client at a time.",
  path: "/gym/",
  ogImage: gymPhotos.wide,
});

/** Only what is visible in the owner's photos of the gym. */
const equipment = [
  "All-in-one rig: power rack, smith machine and cable pulleys",
  "Adjustable bench, Olympic barbell and plates",
  "Full rack of hex dumbbells and a range of kettlebells",
  "Air bike, treadmill and WaterRower rowing machine",
  "Foam rollers, mats and mobility kit",
  "Full-length mirror walls and skylights for natural light",
];

export default function GymPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink">
        <div className="absolute inset-0">
          <Image
            src={gymPhotos.fullLength.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
          <div className="grain absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6">
          <Breadcrumbs tone="dark" crumbs={[{ name: "The Gym", path: "/gym/" }]} />
          <p className="eyebrow eyebrow-rule rise mb-5 text-gold" style={{ ["--rise-delay" as string]: "60ms" }}>
            Private · fully equipped · yours for the hour
          </p>
          <h1 className="display rise max-w-3xl text-3xl text-paper sm:text-[2.6rem]" style={{ ["--rise-delay" as string]: "160ms" }}>
            A private gym in the heart of Blackheath
          </h1>
          <p className="rise mt-6 max-w-2xl text-lg text-mist" style={{ ["--rise-delay" as string]: "270ms" }}>
            No members. No crowds. When you train at KD, the whole gym is yours — one client,
            one coach, and everything you need within arm&apos;s reach.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-4" style={{ ["--rise-delay" as string]: "380ms" }}>
            <Link href="/contact-us/" className="btn btn-primary">
              Book a free intro session
            </Link>
            <a href="#inside" className="btn btn-outline-light">
              See inside
            </a>
          </div>
        </div>
      </section>

      {/* Gallery — swipe through the gym */}
      <section id="inside" className="scroll-mt-24 overflow-hidden py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="sm:mx-[11%] lg:mx-[13%]">
            <SectionHeading eyebrow="Take a look around" title="Inside the gym" />
          </div>
          <GymGallery photos={gymGallery} />
        </div>
      </section>

      {/* The space */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl border-y border-line px-4 py-20 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeading eyebrow="The space" title="Built for serious, private training" />
              <p className="text-stone">
                The gym is at {business.currentAddress.line1}{" "}
                in Blackheath Village, three
                minutes&apos; walk from the station — a dedicated private training floor under
                skylights, with mirror walls, a professional finish and none of the noise of a
                commercial gym. Sessions run one client (or one couple) at a time, so every rack,
                bar and metre of floor is yours.
              </p>
              <ul className="mt-5 space-y-2.5">
                {equipment.map((e) => (
                  <li key={e} className="flex gap-3">
                    <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-brass" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={140}>
              <div className="relative">
                <div className="card-img relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={gymPhotos.cardio.src}
                    alt={gymPhotos.cardio.alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="absolute -bottom-4 left-5 border border-brass/40 bg-paper px-4 py-2 text-[0.7rem] uppercase tracking-[0.25em] text-brass">
                  Est. {business.foundingYear}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Training in action */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="In session" title="One coach. One client. Full focus." />
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="card-img relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={images.oneToOne.src}
                alt={images.oneToOne.alt}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="photo object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120} className="flex flex-col justify-center">
            <p className="text-stone">
              Every session is coached one-to-one: technique corrected in real time, loads
              matched to how you&apos;re moving today, and a programme that adapts week on
              week. Beginners, returners and experienced lifters all train here — the room
              simply removes everything that gets in the way.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/1-to-1-training/" className="btn btn-outline">
                1 to 1 training
              </Link>
              <Link href="/gym-rent/" className="btn btn-outline">
                Studio hire for PTs
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Rooms cross-link */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <Reveal>
              <p className="eyebrow eyebrow-rule mb-4 text-euca">Also in the building</p>
              <h2 className="display text-2xl text-ink sm:text-3xl">
                Treatment &amp; beauty rooms to rent
              </h2>
              <p className="mt-3 max-w-2xl text-stone">
                Private rooms for physiotherapists, massage therapists and beauty therapists —
                let full-time at competitive rents, alongside the gym and kept to the same standards.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <Link href="/rooms-to-rent/" className="btn btn-euca shrink-0">
                Rooms to rent
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <TrialCta title="Train here" />
    </>
  );
}
