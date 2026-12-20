import Link from "next/link";
import { getAdminSections } from "@/lib/admin/data";

export const metadata = { title: "About page" };

export default async function AboutAdminPage() {
  const sections = (await getAdminSections()).filter((s) => s.page === "about");

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl">About page</h1>
        <Link href="/about" target="_blank" rel="noopener" className="link-underline text-sm">
          View page ↗
        </Link>
      </div>
      <p className="mt-1 text-forest/65">
        Edit the text and images on the About page — the intro, the heritage quote, each timeline milestone (its text
        and photo), and the enquiry prompt. Click a section to edit it.
      </p>

      <ul className="mt-6 divide-y divide-forest/10 overflow-hidden rounded-xl bg-white">
        {sections.map((s) => (
          <li key={s.id}>
            <Link href={`/admin/pages/${s.id}`} className="flex items-center gap-4 px-5 py-4 hover:bg-stone/50">
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{s.label}</span>
                <span className="block truncate text-sm text-forest/55">{s.heading ?? "—"}</span>
              </span>
              {s.image_url && (
                <span className="rounded-full bg-caramel/15 px-2.5 py-0.5 text-xs text-walnut">Has image</span>
              )}
              {!s.published && (
                <span className="rounded-full bg-forest/10 px-2.5 py-0.5 text-xs text-forest/60">Hidden</span>
              )}
              <span className="text-sm text-forest/40">Edit →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
