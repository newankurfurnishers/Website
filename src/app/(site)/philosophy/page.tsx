import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EnquiryBanner } from "@/components/enquiry-banner";
import { getCategories, getElements, getSections } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Our philosophy",
    description:
      "The five elements of nature — Earth, Water, Fire, Air and Space. Rooted in Indian design tradition, they are the lens through which New Ankur Furnishers shapes every material, proportion and room.",
    path: "/philosophy",
    image: "/images/elements/earth.webp",
  });
}

const FRAMEWORK_FALLBACK = [
  {
    title: "A timeless framework",
    text: "Rooted in Indian philosophy and design tradition. Each element is a principle of balance, harmony and human flourishing — not a material or an aesthetic.",
  },
  {
    title: "A complete philosophy",
    text: "Together, the five elements form a coherent lens through which every design decision, every material choice and every spatial composition is made.",
  },
  {
    title: "Not a gimmick",
    text: "This is how we think, how we create, how we live. It is the organizing intelligence of everything we do.",
  },
];

export default async function PhilosophyPage() {
  const [elements, categories, sections] = await Promise.all([
    getElements(),
    getCategories(),
    getSections("philosophy"),
  ]);
  const opening = sections.opening;
  const intro = sections.intro;
  const framework = sections.framework?.items?.length ? sections.framework.items : FRAMEWORK_FALLBACK;
  const values = opening?.items ?? [];

  return (
    <>
      {/* Company philosophy first; the five elements follow below */}
      <section className="relative overflow-hidden">
        {/* Warm layered background behind the opening */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(120%_120%_at_0%_0%,#efe7d9_0%,#e6d9c6_45%,#dccdb3_100%)]"
        />
        <svg
          aria-hidden
          viewBox="0 0 200 200"
          className="pointer-events-none absolute -left-16 -top-10 -z-10 h-[22rem] w-[22rem] text-walnut/[0.07]"
          fill="currentColor"
        >
          <path d="M100 8c34 40 60 70 60 104a60 60 0 1 1-120 0c0-34 26-64 60-104Z" />
          <path d="M100 40v128" stroke="#e6d9c6" strokeWidth="3" fill="none" />
        </svg>

        <div className="container-site py-20 md:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="text-walnut">{opening?.eyebrow ?? "Our philosophy"}</p>
              <h1 className="mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-[1.05]">
                {opening?.heading ?? "We furnish the way we'd furnish our own home."}
              </h1>
              {(opening?.body ??
                "For four decades in Patna, we've believed a home isn't furnished with objects — it's furnished with care. We choose honest materials, make pieces to suit how you actually live, and fit everything with our own team.\n\nOur approach is quiet and considered — comfort that lasts and rooms that feel balanced rather than simply filled. That belief has a name and a structure.")
                .split("\n\n")
                .map((para) => (
                  <p key={para.slice(0, 24)} className="mt-5 max-w-[56ch] text-lg text-forest/80">
                    {para}
                  </p>
                ))}
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-stone shadow-[0_34px_70px_-34px_rgba(31,34,30,0.5)] ring-1 ring-forest/10">
                <Image
                  src={opening?.image_url ?? "/images/hero/living-arch.webp"}
                  alt={opening?.image_alt ?? "A calm, considered living room"}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {values.length > 0 && (
            <ul className="mt-16 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v, i) => (
                <li key={v.title} className="border-t border-forest/15 pt-5">
                  <p className="font-display text-caramel">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-2 font-display text-lg text-forest">{v.title}</p>
                  {v.text && <p className="mt-1 text-forest/70">{v.text}</p>}
                </li>
              ))}
            </ul>
          )}

          <a
            href="#five-elements"
            className="group mt-16 inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-walnut"
          >
            Our organizing idea — the five elements
            <span className="flex size-9 items-center justify-center rounded-full border border-walnut/40 transition-colors group-hover:border-walnut group-hover:bg-walnut group-hover:text-sand">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      </section>

      <section id="five-elements" className="scroll-mt-20 bg-forest text-sand">
        <div className="container-site py-20 md:py-28">
          <p className="text-olive">{intro?.eyebrow ?? "The brand idea"}</p>
          <h2 className="mt-3 text-[clamp(2.8rem,6vw,5.5rem)] leading-[1.02]">
            {intro?.heading ?? "Five Elements of Nature"}
          </h2>
          <p className="mt-6 font-display text-xl tracking-[0.1em] text-sand/70">
            Earth · Water · Fire · Air · Space
          </p>
          <p className="mt-6 max-w-[56ch] text-lg text-sand/80">
            {intro?.body ??
              "Rooted in Indian philosophy and design tradition, the five elements are our organizing intelligence — a lens for every material we choose, every proportion we draw and every room we compose."}
          </p>
          <nav aria-label="The five elements" className="mt-10 flex flex-wrap gap-3">
            {elements.map((el) => (
              <a
                key={el.slug}
                href={`#${el.slug}`}
                className="rounded-full px-4 py-2 text-sand/85 shadow-[inset_0_0_0_1px_var(--color-olive)] transition-colors hover:bg-olive/15"
              >
                {el.name}
                <span className="text-sand/50"> · {el.sanskrit}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="container-site py-16 md:py-20">
        <ul className="grid gap-6 md:grid-cols-3">
          {framework.map((f) => (
            <li key={f.title} className="rounded-[1.25rem] border-l-2 border-caramel bg-sand/45 p-7">
              <h2 className="font-display text-xl">{f.title}</h2>
              <p className="mt-3 text-forest/80">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {elements.map((el, i) => {
        const inElement = categories.filter((c) => c.element === el.slug);
        return (
          <section key={el.slug} id={el.slug} className="scroll-mt-24 border-t border-forest/10">
            <div className="container-site grid items-start gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-stone lg:sticky lg:top-24">
                  <Image
                    src={el.image_url}
                    alt={el.image_alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div>
                <p className="font-display text-olive">{el.sanskrit}</p>
                <h2 className="mt-1 text-[clamp(2rem,4vw,3.2rem)] leading-tight">
                  {el.name}
                  {el.subtitle && <span className="text-forest/50"> — {el.subtitle}</span>}
                </h2>
                {el.lead && <p className="mt-5 max-w-[48ch] text-lg italic text-forest/70">{el.lead}</p>}

                <dl className="mt-8 grid gap-6">
                  {el.principle && <Block label="The principle" text={el.principle} />}
                  {el.in_design && <Block label="In design" text={el.in_design} />}
                  {el.story_label && el.story_text && <Block label={el.story_label} text={el.story_text} />}
                  {el.visual_language && <Block label="Visual language" text={el.visual_language} />}
                </dl>

                {inElement.length > 0 && (
                  <div className="mt-9">
                    <p className="text-sm text-walnut">In this element</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {inElement.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/products/${c.slug}`}
                            className="inline-block rounded-full bg-sand px-4 py-2 text-forest transition-colors hover:bg-[#dcc4a8]"
                          >
                            {c.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <EnquiryBanner />
    </>
  );
}

function Block({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <dt className="font-medium text-walnut">{label}</dt>
      <dd className="mt-1 max-w-[52ch] text-lg text-forest/80">{text}</dd>
    </div>
  );
}
