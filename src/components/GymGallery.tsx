"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { GymPhoto } from "@/data/images";

const pad = (n: number) => String(n).padStart(2, "0");

/** Distance between two neighbouring slides (slide width + flex gap). */
function stepOf(el: HTMLElement | null) {
  const slide = el?.querySelector<HTMLElement>("[data-slide]");
  if (!el || !slide) return 0;
  return slide.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
}

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.4}>
      {dir === "prev" ? <path d="M15 5l-7 7 7 7" /> : <path d="M9 5l7 7-7 7" />}
    </svg>
  );
}

/**
 * Swipeable gym gallery: a centred scroll-snap track (native touch swipe and
 * trackpad scrolling, neighbouring photos peeking at the sides), arrow and
 * thumbnail controls, and a full-screen lightbox on click. No dependencies.
 */
export function GymGallery({ photos }: { photos: GymPhoto[] }) {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const n = photos.length;

  const goTo = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const target = (i + n) % n;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target * stepOf(el), behavior: reduce ? "auto" : "smooth" });
    setIndex(target);
  }, [n]);

  const onScroll = () => {
    const step = stepOf(track.current);
    if (!step || !track.current) return;
    const i = Math.round(track.current.scrollLeft / step);
    setIndex(Math.max(0, Math.min(n - 1, i)));
  };

  // Lightbox: native <dialog> (focus trap, Esc to close) + scroll lock.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (lightbox !== null && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (lightbox === null && d.open) {
      d.close();
    }
  }, [lightbox]);

  const closeLightbox = () => {
    document.documentElement.style.overflow = "";
    if (lightbox !== null) goTo(lightbox); // land the inline gallery on the last photo viewed
    setLightbox(null);
  };
  const stepLightbox = (delta: number) =>
    setLightbox((i) => (i === null ? i : (i + delta + n) % n));

  const onKey = (e: React.KeyboardEvent, delta: (d: number) => void) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      delta(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      delta(-1);
    }
  };

  const current = photos[index];

  return (
    <div aria-roledescription="carousel" aria-label="Photos of the gym">
      {/* Track — full-bleed on phones so the neighbours peek in from the edges */}
      <div className="relative -mx-4 sm:mx-0">
        <div
          ref={track}
          onScroll={onScroll}
          onKeyDown={(e) => onKey(e, (d) => goTo(index + d))}
          tabIndex={0}
          aria-label="Gym photos — use the arrow keys to browse"
          className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain focus-visible:outline-none sm:gap-5"
        >
          <div aria-hidden className="w-[calc(7%-0.75rem)] shrink-0 sm:w-[calc(11%-1.25rem)] lg:w-[calc(13%-1.25rem)]" />
          {photos.map((p, i) => (
            <figure
              key={p.src}
              data-slide
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${p.caption}`}
              className="relative w-[86%] shrink-0 snap-center sm:w-[78%] lg:w-[74%]"
            >
              <button
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Open photo ${i + 1} full screen: ${p.caption}`}
                className={`group relative block aspect-[16/9] w-full overflow-hidden bg-ink transition-[opacity,transform] duration-500 ${
                  i === index ? "opacity-100" : "scale-[0.96] opacity-45"
                }`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1280px) 920px, (min-width: 1024px) 72vw, (min-width: 640px) 76vw, 86vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-ink/55 text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                  </svg>
                </span>
              </button>
            </figure>
          ))}
          <div aria-hidden className="w-[calc(7%-0.75rem)] shrink-0 sm:w-[calc(11%-1.25rem)] lg:w-[calc(13%-1.25rem)]" />
        </div>

        {/* Side arrows over the peeking neighbours (tablet and up) */}
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Previous photo"
          className="absolute left-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-paper/40 bg-ink/70 text-paper transition-colors hover:bg-ink sm:flex lg:left-4"
        >
          <Arrow dir="prev" />
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Next photo"
          className="absolute right-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-paper/40 bg-ink/70 text-paper transition-colors hover:bg-ink sm:flex lg:right-4"
        >
          <Arrow dir="next" />
        </button>
      </div>

      {/* Caption, counter and controls */}
      <div className="mt-5 flex items-center justify-between gap-4 sm:mx-[11%] lg:mx-[13%]">
        <p className="min-w-0 text-stone" aria-live="polite">
          <span className="display mr-3 text-xl text-brass">
            {pad(index + 1)}
            <span className="text-stone/60"> / {pad(n)}</span>
          </span>
          <span className="text-[0.95rem]">{current.caption}</span>
        </p>
        <div className="flex shrink-0 gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous photo"
            className="flex h-11 w-11 items-center justify-center border border-line text-ink"
          >
            <Arrow dir="prev" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next photo"
            className="flex h-11 w-11 items-center justify-center border border-line text-ink"
          >
            <Arrow dir="next" />
          </button>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="mt-5 hidden gap-3 sm:mx-[11%] sm:grid lg:mx-[13%]" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show photo ${i + 1}: ${p.caption}`}
            aria-current={i === index}
            className={`relative aspect-[16/10] overflow-hidden border transition-all ${
              i === index ? "border-brass opacity-100" : "border-transparent opacity-55 hover:opacity-90"
            }`}
          >
            <Image src={p.src} alt="" fill sizes="160px" className="object-cover" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialog}
        onClose={closeLightbox}
        onKeyDown={(e) => onKey(e, stepLightbox)}
        aria-label="Gym photo viewer"
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink/95 p-0 text-paper backdrop:bg-ink/80"
      >
        {lightbox !== null && (
          <div
            className="relative flex h-full w-full flex-col"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) stepLightbox(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-sm text-mist">
                <span className="mr-3 text-gold">
                  {pad(lightbox + 1)} / {pad(n)}
                </span>
                {photos[lightbox].caption}
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="flex h-11 w-11 items-center justify-center border border-paper/30 hover:border-paper"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.4}>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image
                key={photos[lightbox].src}
                src={photos[lightbox].src}
                alt={photos[lightbox].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center gap-3 py-4">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous photo"
                className="flex h-12 w-12 items-center justify-center border border-paper/30 hover:border-paper"
              >
                <Arrow dir="prev" />
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Next photo"
                className="flex h-12 w-12 items-center justify-center border border-paper/30 hover:border-paper"
              >
                <Arrow dir="next" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
