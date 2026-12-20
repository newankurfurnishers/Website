"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryItem = {
  slug: string;
  name: string;
  description: string;
  image: string | null;
  imageAlt: string;
};

// A horizontal, swipeable gallery of product categories (scroll-snap, no deps).
// Arrows on desktop, dot pagination, drag/swipe on touch.
export function ProductGallery({ items }: { items: GalleryItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const step = () => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    return card ? card.offsetWidth + 20 : (el?.clientWidth ?? 1) * 0.85; // card width + gap-5
  };

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setAtStart(scrollLeft <= 4);
    setAtEnd(scrollLeft + clientWidth >= scrollWidth - 4);
    setActive(Math.round(scrollLeft / step()));
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const nudge = (dir: number) => trackRef.current?.scrollBy({ left: dir * step(), behavior: "smooth" });
  const goTo = (i: number) => trackRef.current?.scrollTo({ left: i * step(), behavior: "smooth" });

  const Arrow = ({ dir, disabled }: { dir: -1 | 1; disabled: boolean }) => (
    <button
      type="button"
      onClick={() => nudge(dir)}
      disabled={disabled}
      aria-label={dir === -1 ? "Previous products" : "Next products"}
      className="flex size-11 items-center justify-center rounded-full border border-forest/25 text-forest transition-colors hover:border-forest hover:bg-forest hover:text-sand disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-forest"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        {dir === -1 ? (
          <path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
    </button>
  );

  return (
    <div>
      <div className="mb-6 hidden justify-end gap-2 md:flex">
        <Arrow dir={-1} disabled={atStart} />
        <Arrow dir={1} disabled={atEnd} />
      </div>

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <Link
            key={item.slug}
            href={`/products/${item.slug}`}
            data-card
            className="group relative w-[78vw] max-w-[21rem] shrink-0 snap-start sm:w-[19rem] lg:w-[21rem]"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-forest">
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(min-width:1024px) 21rem, 78vw"
                  className="object-cover transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
                />
              )}
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(31,34,30,0.95)_0%,rgba(31,34,30,0.82)_28%,rgba(31,34,30,0.32)_55%,transparent_80%)]" />

              {/* Clickability cue */}
              <span className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-sand/15 text-sand ring-1 ring-sand/35 backdrop-blur-sm transition-colors duration-300 group-hover:bg-sand group-hover:text-forest">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>

              <h3 className="absolute inset-x-0 bottom-0 p-6 font-display text-[clamp(1.85rem,2vw+1.1rem,2.4rem)] font-semibold uppercase leading-[1.03] tracking-[0.01em] text-sand [text-shadow:0_1px_14px_rgba(16,18,15,0.6)]">
                {item.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {items.length > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          {items.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${item.name}`}
              aria-current={active === i}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === i ? "w-6 bg-forest" : "w-2 bg-forest/25 hover:bg-forest/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
