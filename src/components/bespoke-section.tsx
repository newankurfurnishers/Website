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
    <section className="bg-gradient-to-b from-[#f3ece2] to-[#efe6d9]">
      <div className="container-site py-20 md:py-28">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-walnut/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-walnut ring-1 ring-walnut/20">
            {section?.eyebrow ?? "Now customising · Upcoming launches"}
          </span>
          <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.4rem)]">{section?.heading ?? "Furniture, made to your brief."}</h2>
          <p className="mt-6 text-lg text-forest/80">
            {section?.body ??
              "Bespoke and crafted as per customer requirement. We're working day and night to bring high-end, durable furniture to the people of Patna. We've started customising:"}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {types.map((t) => (
              <li
                key={t}
                className="rounded-full bg-white/70 px-4 py-2 text-[0.95rem] text-forest shadow-[inset_0_0_0_1px_rgba(94,60,43,0.18)]"
              >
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
