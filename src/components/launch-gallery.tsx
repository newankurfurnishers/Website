"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type LaunchItem = { title: string; subtitle: string; image: string | null; alt: string };

// 3D coverflow gallery: the centre card sits front-and-centre, the others
// recede in perspective. Move the pointer across the strip, use the arrows,
// the arrow keys, or tap a card to bring it forward.
export function LaunchGallery({ items }: { items: LaunchItem[] }) {
  const [active, setActive] = useState(Math.floor(items.length / 2));
  const stage = useRef<HTMLDivElement>(null);
  const pos = useRef(active);
  const target = useRef(active);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    target.current = active;
  }, [active]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const loop = () => {
      pos.current += (target.current - pos.current) * (reduce ? 1 : 0.1);
      const w = Math.min(300, (stage.current?.clientWidth ?? 800) * 0.46);
      cards.current.forEach((el, i) => {
        if (!el) return;
        const d = i - pos.current;
        const a = Math.min(Math.abs(d), 3);
        el.style.transform = `translate3d(${d * w * 0.72}px,0,${-a * 120}px) rotateY(${Math.max(-1, Math.min(1, -d)) * Math.min(a, 1.4) * 38}deg) scale(${1 - a * 0.04})`;
        el.style.opacity = String(1 - Math.min(a / 3.4, 0.82));
        el.style.zIndex = String(100 - Math.round(a * 10));
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [items.length]);

  const clamp = (n: number) => Math.max(0, Math.min(items.length - 1, n));

  return (
    <div
      aria-roledescription="carousel"
      aria-label="Upcoming launches"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") setActive((a) => clamp(a + 1));
        if (e.key === "ArrowLeft") setActive((a) => clamp(a - 1));
      }}
      className="rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-caramel/60"
    >
      <div
        ref={stage}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setActive(clamp(Math.round(((e.clientX - r.left) / r.width) * (items.length - 1))));
        }}
        className="relative h-80 w-full [perspective:1400px] [transform-style:preserve-3d] sm:h-[26rem]"
      >
        {items.map((it, i) => (
          <div
            key={`${it.title}-${i}`}
            ref={(el) => {
              cards.current[i] = el;
            }}
            className="absolute left-1/2 top-0 h-full w-[min(18rem,64vw)] -ml-[min(9rem,32vw)] will-change-transform"
          >
            <button
              type="button"
              aria-label={`${it.title}${it.subtitle ? `, ${it.subtitle}` : ""}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
              className="group relative block size-full overflow-hidden rounded-[1.75rem] bg-forest text-left shadow-[0_34px_60px_-24px_rgba(31,34,30,0.55)] ring-1 ring-forest/10 outline-none focus-visible:ring-2 focus-visible:ring-caramel"
            >
              {it.image && (
                <Image src={it.image} alt={it.alt} fill sizes="(min-width:640px) 18rem, 64vw" className="object-cover" />
              )}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/90 via-forest/25 to-transparent p-5 pt-16 text-sand">
                <span className="block font-display text-lg leading-tight">{it.title}</span>
                {it.subtitle && <span className="mt-0.5 block text-xs text-sand/75">{it.subtitle}</span>}
              </span>
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => setActive((a) => clamp(a - 1))}
          disabled={active === 0}
          className="grid size-10 place-items-center rounded-full border border-forest/25 text-forest transition-colors hover:border-forest hover:bg-forest hover:text-sand active:scale-90 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-forest"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 6-6 6 6 6" />
          </svg>
        </button>
        <p className="w-14 text-center text-sm tabular-nums text-forest/60" aria-live="polite">
          {active + 1} / {items.length}
        </p>
        <button
          type="button"
          aria-label="Next"
          onClick={() => setActive((a) => clamp(a + 1))}
          disabled={active === items.length - 1}
          className="grid size-10 place-items-center rounded-full border border-forest/25 text-forest transition-colors hover:border-forest hover:bg-forest hover:text-sand active:scale-90 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-forest"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
