"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { business } from "@/data/business";
import { gymPhotos, type SiteImage } from "@/data/images";

interface Slide {
  /** Backdrop photo of the gym — crossfades with the slide. */
  photo: SiteImage;
  eyebrow: string;
  /** headline lines; a line marked {accent: true} renders in italic serif gold */
  lines: { text: string; accent?: boolean }[];
  sub: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}

const slides: Slide[] = [
  {
    photo: gymPhotos.evening,
    eyebrow: "Strength • Longevity • Confidence",
    lines: [{ text: "Private personal training" }, { text: "in Blackheath", accent: true }],
    sub: "Lose fat, build muscle, get stronger or come back from injury — one-to-one coaching in a completely private studio, built around you.",
    primary: { label: "Book your free 30-min session", href: "/contact-us/" },
    secondary: { label: "Explore training", href: "/personal-training/" },
  },
  {
    photo: gymPhotos.cardio,
    eyebrow: "Fitness for 50+ · beginners welcome",
    lines: [{ text: "Stronger at 50," }, { text: "60 and beyond.", accent: true }],
    sub: "Strength, mobility and confidence — every exercise adapted to your level, in a private studio with nobody watching.",
    primary: { label: "Explore 50+ training", href: "/fitness-for-50/" },
    secondary: { label: "Free intro session", href: "/contact-us/" },
  },
  {
    photo: gymPhotos.rig,
    eyebrow: "Couples training · two goals, one session",
    lines: [{ text: "Train together," }, { text: "pay less each.", accent: true }],
    sub: "Bring your partner or a friend: individual programmes inside a shared private session — and a lower price per person.",
    primary: { label: "Explore couples training", href: "/couples-training/" },
    secondary: { label: "Free intro session", href: "/contact-us/" },
  },
];

const HOLD_MS = 8000;

/**
 * Noir hero in the prototype's voice: one bright warm studio visual, a big
 * light uppercase serif headline, a single filled button plus a text link.
 * Slides crossfade on a slow timer; controls are three hairlines only.
 */
export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Only the first backdrop loads with the page (it is the LCP image); the
  // others are mounted a moment later so they don't compete for bandwidth.
  const [backdropsReady, setBackdropsReady] = useState(false);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setBackdropsReady(true), 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion.current) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), HOLD_MS);
    return () => clearInterval(t);
  }, [paused]);

  const slide = slides[index];
  /* The first slide's headline is the page's real, visible H1 — it is what
     the server renders and what search engines read. Later slides show a
     presentational headline, so a visually-hidden copy keeps exactly one
     stable H1 in the document whichever slide is up. */
  const isLead = index === 0;
  const Headline = isLead ? "h1" : "p";
  const h1Text = slides[0].lines.map((l) => l.text).join(" ");

  return (
    <section
      aria-roledescription="carousel"
      aria-label="KD Personal Training highlights"
      className="relative isolate overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Backdrop — bright enough to read as a subject, dark scrim on the left
          keeps the copy fully legible */}
      <div aria-hidden className="absolute inset-0">
        {slides.map((s, i) =>
          i === 0 || backdropsReady ? (
            <div
              key={s.photo.src}
              className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={s.photo.src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="hero-zoom photo-warm object-cover object-center opacity-90"
              />
            </div>
          ) : null,
        )}
        {/* Bright daylight photos: a light all-over veil plus the left scrim keep
            the copy readable on every slide and screen width */}
        <div className="absolute inset-0 bg-ink/35 lg:bg-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
      </div>

      <div className="relative z-[1] mx-auto flex min-h-[62svh] w-full max-w-7xl items-center px-4 pb-16 pt-12 sm:px-6 lg:min-h-[580px]">
        {!isLead && <h1 className="sr-only">{h1Text}</h1>}

        {/* Copy — keyed so entrance animations replay per slide */}
        <div key={index} className="max-w-2xl">
          <Headline
            className="display-caps rise text-[2.3rem] leading-[1.16] text-paper sm:text-5xl lg:text-[3.7rem]"
            {...(isLead ? {} : { role: "heading", "aria-level": 2 })}
            style={{ ["--rise-delay" as string]: "60ms" }}
          >
            {/* The trailing space keeps the lines separate words for parsers
                that read the markup without CSS ("training in", not "trainingin"). */}
            {slide.lines.map((l) =>
              l.accent ? (
                <span
                  key={l.text}
                  className="display-light block normal-case italic tracking-[0.02em] text-gold"
                >
                  {l.text}{" "}
                </span>
              ) : (
                <span key={l.text} className="block">
                  {l.text}{" "}
                </span>
              ),
            )}
          </Headline>
          <p
            className="rise mt-5 flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.28em] text-paper/70"
            style={{ ["--rise-delay" as string]: "160ms" }}
          >
            <span aria-hidden className="h-px w-8 bg-gold/70" />
            {slide.eyebrow}
          </p>
          <p
            className="rise mt-6 max-w-md text-[0.95rem] leading-relaxed text-mist"
            style={{ ["--rise-delay" as string]: "260ms" }}
          >
            {slide.sub}
          </p>
          <div
            className="rise mt-8 flex flex-wrap items-center gap-6"
            style={{ ["--rise-delay" as string]: "360ms" }}
          >
            <Link href={slide.primary.href} className="btn btn-primary">
              {slide.primary.label}
            </Link>
            <Link
              href={slide.secondary.href}
              className="border-b border-paper/40 pb-0.5 text-[0.68rem] uppercase tracking-[0.22em] text-paper/80 transition-colors hover:border-gold hover:text-paper"
            >
              {slide.secondary.label}
            </Link>
          </div>
          <a
            href={business.googleReviewsUrl}
            target="_blank"
            rel="noopener"
            className="rise mt-9 inline-flex items-center gap-3 text-xs tracking-wide text-mist transition-colors hover:text-paper"
            style={{ ["--rise-delay" as string]: "460ms" }}
          >
            <span aria-hidden className="tracking-[0.3em] text-gold">
              ★★★★★
            </span>
            Rated by real clients on Google
          </a>
        </div>
      </div>

      {/* Controls — three hairlines, nothing else */}
      <div className="absolute inset-x-0 bottom-6 z-20">
        <div className="mx-auto flex max-w-7xl items-center gap-2.5 px-4 sm:px-6">
          {slides.map((s, i) => (
            <button
              key={s.eyebrow}
              type="button"
              aria-label={`Slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`h-px transition-all duration-300 ${
                i === index ? "w-10 bg-gold" : "w-6 bg-paper/30 hover:bg-paper/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
