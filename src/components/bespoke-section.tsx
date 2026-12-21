import Link from "next/link";
import type { PageSection } from "@/content/types";
import { LaunchGallery, type LaunchItem } from "./launch-gallery";

const DEFAULT_TYPES = ["Sofas", "Chairs & Accent", "Tea Tables", "Consoles", "Soft Beds", "Centre Tables", "Dining Sets"];

const DEFAULT_LAUNCHES: LaunchItem[] = [
  { title: "Accent Chairs", subtitle: "Sculptural seating on turned bases", image: "/images/bespoke/launch-1.jpg", alt: "Sculptural accent chairs on turned wooden pedestal bases" },
  { title: "Upholstered Bench", subtitle: "Soft bouclé on carved legs", image: "/images/bespoke/launch-2.jpg", alt: "Upholstered bench on carved wooden legs" },
  { title: "Carved Accents", subtitle: "Hand-worked wooden chairs", image: "/images/bespoke/launch-3.jpg", alt: "Carved wooden accent chairs" },
];

// Homepage: bespoke / custom furniture — a short note plus a 3D coverflow
// gallery of the pieces we're about to launch. All text and images are editable
// in the admin (Pages → Home: the "bespoke" and "launch" sections).
export function BespokeSection({ section, launches }: { section?: PageSection; launches?: PageSection[] }) {
  const types = section?.items?.length ? section.items.map((it) => it.title) : DEFAULT_TYPES;
  const items: LaunchItem[] =
    launches && launches.length > 0
      ? launches.map((l) => ({ title: l.heading ?? "", subtitle: l.body ?? "", image: l.image_url ?? null, alt: l.image_alt ?? l.heading ?? "" }))
      : DEFAULT_LAUNCHES;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f3ece2] to-[#efe6d9]">
      {/* faint motif, top-right — echoes the philosophy page */}
      <svg
        aria-hidden
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-16 -top-14 h-[24rem] w-[24rem] text-walnut/[0.05]"
        fill="currentColor"
      >
        <path d="M100 8c34 40 60 70 60 104a60 60 0 1 1-120 0c0-34 26-64 60-104Z" />
      </svg>

      <div className="container-site relative py-20 md:py-28">
        {/* Editorial header — heading left, intro right (bottom-aligned) */}
        <div className="grid gap-x-14 gap-y-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-walnut/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-walnut ring-1 ring-walnut/20">
              {section?.eyebrow ?? "Now customising · Upcoming launches"}
            </span>
            <h2 className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.05]">
              {section?.heading ?? "Furniture, made to your brief."}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="border-l-2 border-caramel/60 pl-5 text-lg text-forest/80">
              {section?.body ??
                "Bespoke and crafted as per customer requirement. We're working day and night to bring high-end, durable furniture to the people of Patna. We've started customising:"}
            </p>
          </div>
        </div>

        {/* What we're customising — refined tag row */}
        <div className="mt-11">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-walnut/70">What we&rsquo;re customising</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {types.map((t) => (
              <li
                key={t}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.95rem] text-forest shadow-[0_1px_0_rgba(94,60,43,0.04),inset_0_0_0_1px_rgba(94,60,43,0.14)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className="size-1.5 rounded-full bg-caramel" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14">
          <LaunchGallery items={items} />
        </div>

        <div className="mt-12 flex justify-center">
          <Link href={section?.cta_href ?? "/contact?interest=Bespoke%20furniture"} className="btn btn-dark">
            {section?.cta_label ?? "Enquire about custom furniture"}
          </Link>
        </div>
      </div>
    </section>
  );
}
