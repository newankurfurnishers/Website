import type { Metadata } from "next";
import { EnquiryBanner } from "@/components/enquiry-banner";
import { ProductGallery } from "@/components/product-gallery";
import { getCategories, getSections } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Products",
    description:
      "Curtains, blinds, flooring, wallpapers, mattresses, rugs, furniture and more — everything New Ankur Furnishers supplies and fits, in one place.",
    path: "/products",
    image: "/images/brochure/curtains-sheer.webp",
  });
}

export default async function ProductsPage() {
  const [categories, sections] = await Promise.all([getCategories(), getSections("products")]);
  const intro = sections.intro;

  const items = categories.map((c) => ({
    slug: c.slug,
    name: c.name,
    description: c.intro ?? c.tagline ?? "",
    image: c.hero_image_url,
    imageAlt: c.hero_image_alt || c.name,
  }));

  return (
    <>
      <section className="container-site py-16 md:py-24">
        <p className="text-walnut">{intro?.eyebrow ?? "What we do"}</p>
        <h1 className="mt-3 max-w-[20ch] text-[clamp(2.6rem,5vw,4.5rem)]">
          {intro?.heading ?? "Everything your space needs."}
        </h1>
        <p className="mt-6 max-w-[58ch] text-lg text-forest/75">
          {intro?.body ??
            "Curtains, flooring, wallpaper, mattresses, rugs, furniture and more — every category measured, supplied and fitted by our own team. Swipe through the range, or tap a category to see more."}
        </p>

        <div className="mt-12">
          <ProductGallery items={items} />
        </div>
      </section>

      <EnquiryBanner />
    </>
  );
}
