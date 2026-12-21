import Image from "next/image";
import Link from "next/link";
import { getAdminSections } from "@/lib/admin/data";
import { addLaunchCard } from "./actions";
import { DeleteCardButton } from "./delete-button";

export const metadata = { title: "Launch cards" };

export default async function LaunchesAdminPage() {
  const cards = (await getAdminSections())
    .filter((s) => s.page === "home" && s.key.startsWith("launch-"))
    .sort((a, b) => a.sort - b.sort);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl">Upcoming launch cards</h1>
        <Link href="/" target="_blank" rel="noopener" className="link-underline text-sm">
          View on site ↗
        </Link>
      </div>
      <p className="mt-1 max-w-2xl text-forest/65">
        The cards in the &ldquo;Now customising &middot; Upcoming launches&rdquo; gallery on the home page. Each card has
        a title, a subtitle and a photo. Add as many as you like.
      </p>

      <form action={addLaunchCard} className="mt-6">
        <button type="submit" className="btn btn-dark">
          + Add a launch card
        </button>
      </form>

      {cards.length === 0 ? (
        <p className="mt-6 rounded-xl bg-white px-5 py-10 text-center text-forest/60">
          No launch cards yet. Add your first one above.
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <li key={c.id} className="overflow-hidden rounded-xl bg-white">
              <div className="relative aspect-[4/3] bg-stone">
                {c.image_url ? (
                  <Image src={c.image_url} alt={c.image_alt ?? ""} fill sizes="(min-width:1024px) 30vw, 45vw" className="object-cover" />
                ) : (
                  <span className="grid h-full place-items-center text-sm text-forest/40">No image</span>
                )}
              </div>
              <div className="p-4">
                <p className="font-medium">{c.heading || "Untitled card"}</p>
                {c.body && <p className="truncate text-sm text-forest/55">{c.body}</p>}
                <div className="mt-3 flex items-center justify-between">
                  <Link href={`/admin/pages/${c.id}`} className="link-underline text-sm">
                    Edit text &amp; image →
                  </Link>
                  <DeleteCardButton id={c.id} name={c.heading || "this"} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-8 text-sm text-forest/55">
        Tip: a card&rsquo;s <strong className="font-medium text-forest">Heading</strong> is its title and the{" "}
        <strong className="font-medium text-forest">Body</strong> is the small subtitle shown on the card.
      </p>
    </div>
  );
}
