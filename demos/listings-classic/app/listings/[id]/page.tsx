import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import ListingCard from "@/components/ListingCard";
import { fetchListing, fetchSimilarListings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = await fetchListing(id);
  if (!listing) notFound();
  const similar = await fetchSimilarListings();
  return (
    <div>
      <Header />
      <main className="mx-auto max-w-3xl px-6 py-8">
        <Link href="/" className="text-sm text-[var(--text-muted)] hover:underline">
          ← Back to listings
        </Link>
        <div className="mt-4 h-56 rounded-xl" style={{ background: listing.color }} />
        <p className="mt-4 text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">{listing.tag}</p>
        <h1 className="mt-1 text-2xl font-semibold">£{listing.price.toLocaleString()}</h1>
        <p className="text-[var(--text-muted)]">{listing.address}, {listing.area}</p>
        <p className="mt-1 text-sm text-[var(--text-muted)]">{listing.beds} beds · {listing.baths} baths</p>
        <p className="mt-4 leading-relaxed">{listing.description}</p>

        <h2 className="mt-12 text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wide">
          Similar listings
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Not cached — fetched again, in full, on every single visit.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {similar.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      </main>
    </div>
  );
}
