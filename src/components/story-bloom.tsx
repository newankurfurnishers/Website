"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export function StoryBloom({
  eyebrow,
  heading,
  body,
  ctaLabel = "Our story",
  ctaHref = "/about",
}: {
  eyebrow?: string | null;
  heading?: string | null;
  body?: string | null;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const maxDepth = 9;
    const mouse = { x: 0, y: 0, active: false };
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#e6d9c6";
      ctx.fillRect(0, 0, w, h);
      mouse.x = w / 2;
      mouse.y = h;
    };

    const drawBranch = (x: number, y: number, angle: number, length: number, depth: number, grown: number) => {
      if (depth > grown || length < 1) return;
      const endX = x + Math.cos(angle) * length;
      const endY = y + Math.sin(angle) * length;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(endX, endY);
      const fade = 1 - depth / maxDepth;
      ctx.strokeStyle = `rgba(140,150,80,${fade * 0.72})`;
      ctx.lineWidth = Math.max(0.4, 1.6 - (depth / maxDepth) * 1.2);
      ctx.stroke();

      const dist = Math.hypot(endX - mouse.x, endY - mouse.y);
      const effect = mouse.active ? Math.max(0, 1 - dist / (h / 2)) : 0;
      const offset = (Math.PI / 8) * effect;
      drawBranch(endX, endY, angle - Math.PI / 10 - offset, length * 0.8, depth + 1, grown);
      drawBranch(endX, endY, angle + Math.PI / 10 + offset, length * 0.8, depth + 1, grown);
    };

    let raf = 0;
    let grown = 0;
    let started = false;

    const frame = () => {
      ctx.fillStyle = "rgba(230,217,198,0.16)"; // stone trail fade
      ctx.fillRect(0, 0, w, h);
      drawBranch(w / 2, h, -Math.PI / 2, h / 5, 0, grown);
      if (grown < maxDepth) grown += 0.03;
      raf = requestAnimationFrame(frame);
    };

    const point = (clientX: number, clientY: number) => {
      const rect = section.getBoundingClientRect();
      mouse.x = clientX - rect.left;
      mouse.y = clientY - rect.top;
      mouse.active = true;
    };
    const onMove = (e: MouseEvent) => point(e.clientX, e.clientY);
    const onLeave = () => {
      mouse.active = false;
    };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) point(t.clientX, t.clientY);
    };
    const onTouchEnd = () => {
      mouse.active = false;
    };

    resize();

    // Start the growth only once the section scrolls into view, so it is seen
    // growing (on mobile it would otherwise finish off-screen) and is measured
    // at its real size.
    const start = () => {
      if (started) return;
      started = true;
      resize();
      if (reduced) {
        ctx.fillStyle = "#e6d9c6";
        ctx.fillRect(0, 0, w, h);
        drawBranch(w / 2, h, -Math.PI / 2, h / 5, 0, maxDepth);
        return;
      }
      grown = 0;
      frame();
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start();
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(section);

    window.addEventListener("resize", resize);
    section.addEventListener("mousemove", onMove);
    section.addEventListener("mouseleave", onLeave);
    section.addEventListener("touchstart", onTouch, { passive: true });
    section.addEventListener("touchmove", onTouch, { passive: true });
    section.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
      section.removeEventListener("touchstart", onTouch);
      section.removeEventListener("touchmove", onTouch);
      section.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88svh] items-center justify-center overflow-hidden bg-stone py-24"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone via-stone/20 to-transparent" />

      <div className="container-site relative z-10 text-center">
        <p
          className="story-up inline-flex items-center gap-2 rounded-full border border-forest/20 bg-stone/60 px-4 py-1.5 text-sm text-forest/80 backdrop-blur-sm"
          style={{ animationDelay: "1.1s" }}
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M12 21V9" />
            <path d="M12 13c-4 0-6-3-6-6 3.5 0 6 2 6 6Z" />
            <path d="M12 11c3.3 0 5-2.4 5-5-3 0-5 1.8-5 5Z" />
          </svg>
          {eyebrow || "Rooted in Patna since 1984"}
        </p>
        <h2
          className="story-up mx-auto mt-6 max-w-[20ch] text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05] text-forest"
          style={{ animationDelay: "1.25s" }}
        >
          {heading}
        </h2>
        {body && (
          <p className="story-up mx-auto mt-6 max-w-[52ch] text-lg text-forest/75" style={{ animationDelay: "1.4s" }}>
            {body}
          </p>
        )}
        <div className="story-up mt-10" style={{ animationDelay: "1.55s" }}>
          <Link href={ctaHref} className="btn btn-dark">
            {ctaLabel}
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
