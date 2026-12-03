import { Suspense } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import ListingCard from "@/components/ListingCard";
import ListingDetail from "@/components/ListingDetail";
import ListingDetailSkeleton from "@/components/ListingDetailSkeleton";
import { fetchSimilarListings, Listing } from "@/lib/data";

// Cached and identical on every listing's page, so it's safe to await here
// in the shell — unlike `params`, it never ties this page to one URL.
async function getSimilarListings(): Promise<Listing[]> {
  "use cache";
  return fetchSimilarListings();
}

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const similar = await getSimilarListings();

  return (
    <div>
      <Header />
      <main className="mx-auto max-w-3xl px-6 py-8">
        <Link href="/" className="text-sm text-[var(--text-muted)] hover:underline">
          ← Back to listings
        </Link>
        <Suspense fallback={<ListingDetailSkeleton />}>
          <ListingDetail params={params} />
        </Suspense>

        <h2 className="mt-12 text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wide">
          Similar listings
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Cached — the same 3 listings, in the shell, on every listing&apos;s page.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {similar.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </main>
    </div>
  );
}
