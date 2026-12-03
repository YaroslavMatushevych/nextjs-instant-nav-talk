import Header from "@/components/Header";
import ListingCard from "@/components/ListingCard";
import { fetchListingsCore, Listing } from "@/lib/data";

// The expensive search fetch is identical for every visitor, so it's cached
// and joins the prerendered shell — the grid never blocks on it.
async function getCachedListings(): Promise<Listing[]> {
  "use cache";
  return fetchListingsCore();
}

export default async function HomePage() {
  const listings = await getCachedListings();

  return (
    <div>
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-8">
        <h1 className="text-xl font-semibold">For sale</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          The shell above is cached and prerendered — it ships instantly. Each listing still has
          genuinely dynamic data (live viewer counts), so that one part streams in behind Suspense.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </main>
    </div>
  );
}
