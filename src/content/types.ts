export type Item = { title: string; text?: string };

export type SiteSettings = {
  business_name: string;
  tagline: string;
  established_year: number;
  phones: string[];
  whatsapp: string | null;
  email: string | null;
  address: string | null;
  map_embed_url: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  store_hours: string | null;
  seo_title: string | null;
  seo_description: string | null;
};

export type PageSection = {
  page: string;
  key: string;
  label: string;
  eyebrow?: string | null;
  heading?: string | null;
  body?: string | null;
  image_url?: string | null;
  image_alt?: string | null;
  cta_label?: string | null;
  cta_href?: string | null;
  items?: Item[];
  sort: number;
};

export type ElementSlug = "earth" | "water" | "fire" | "air" | "space";

export type NatureElement = {
  slug: ElementSlug;
  name: string;
  sanskrit: string;
  tagline: string;
  description: string;
  image_url: string;
  image_alt: string;
  sort: number;
  // Philosophy page long-form content
  subtitle: string | null;
  lead: string | null;
  principle: string | null;
  in_design: string | null;
  story_label: string | null;
  story_text: string | null;
  visual_language: string | null;
};

export type Sector = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  body?: string | null;
  highlights: Item[];
  image_url: string;
  image_alt: string;
  sort: number;
  seo_title?: string | null;
  seo_description?: string | null;
};

export type Testimonial = {
  name: string;
  context: string | null;
  quote: string;
  sort: number;
};

export type Tag = { slug: string; name: string };

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  author: string;
  published_at: string;
  tags: Tag[];
  categories: string[]; // category slugs
};

export type Post = PostSummary & {
  content_html: string;
  seo_title: string | null;
  seo_description: string | null;
  og_image_url: string | null;
};

export type CategoryImage = { url: string; alt: string };

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
  intro: string;
  body?: string | null;
  subtypes: string[];
  hero_image_url: string;
  hero_image_alt: string;
  element: ElementSlug | null;
  sectors: string[]; // sector slugs
  images: CategoryImage[];
  sort: number;
  seo_title?: string | null;
  seo_description?: string | null;
};
