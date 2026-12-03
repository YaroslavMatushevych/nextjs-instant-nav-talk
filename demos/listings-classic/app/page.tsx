import Header from "@/components/Header";
import ListingCard from "@/components/ListingCard";
import { fetchListings } from "@/lib/data";

// No "use cache", no Suspense — the whole page waits on this one fetch
// before a single byte of the response goes out.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const listings = await fetchListings();
  return (
    <div>
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-8">
        <h1 className="text-xl font-semibold">For sale</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Click any listing. The whole page blocks until the server round trip finishes.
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
