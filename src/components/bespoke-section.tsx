import Image from "next/image";
import Link from "next/link";

const TYPES = [
  "Sofas",
  "Chairs & Accent",
  "Tea Tables",
  "Consoles",
  "Soft Beds",
  "Centre Tables",
  "Dining Sets",
];

const LAUNCHES = [
  { src: "/images/bespoke/launch-1.jpg", alt: "Sculptural accent chairs on turned wooden pedestal bases" },
  { src: "/images/bespoke/launch-2.jpg", alt: "Upholstered bench on carved wooden legs" },
  { src: "/images/bespoke/launch-3.jpg", alt: "Carved wooden accent chairs" },
];

// Homepage: bespoke / custom furniture — a short note plus a gallery of the
// pieces we're about to launch.
export function BespokeSection() {
  return (
    <section className="bg-gradient-to-b from-[#f3ece2] to-[#efe6d9]">
      <div className="container-site py-20 md:py-28">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-walnut/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-walnut ring-1 ring-walnut/20">
            Now customising · Upcoming launches
          </span>
          <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.4rem)]">Furniture, made to your brief.</h2>
          <p className="mt-6 text-lg text-forest/80">
            Bespoke and crafted as per customer requirement. We&rsquo;re working day and night to bring high-end,
            durable furniture to the people of Patna. We&rsquo;ve started customising:
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {TYPES.map((t) => (
              <li
                key={t}
                className="rounded-full bg-white/70 px-4 py-2 text-[0.95rem] text-forest shadow-[inset_0_0_0_1px_rgba(94,60,43,0.18)]"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LAUNCHES.map((im) => (
            <figure key={im.src} className="group relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-stone">
              <Image
                src={im.src}
                alt={im.alt}
                fill
                sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
                className="object-cover transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
              />
              <figcaption className="absolute left-4 top-4 rounded-full bg-stone/85 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-walnut backdrop-blur-sm">
                Upcoming launch
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/contact?interest=Bespoke%20furniture" className="btn btn-dark">
            Enquire about custom furniture
          </Link>
        </div>
      </div>
    </section>
  );
}
