import { notFound } from "next/navigation";
import { fetchListingCore } from "@/lib/data";

// Deliberately NOT cached: `id` is URL data, so per the Partial Prefetching
// model it can't join the shared App Shell. It re-fetches — with the same
// artificial delay — and re-shows the skeleton on every single visit,
// proving this piece never gets frozen the way "Similar listings" does.
//
// `params` is a dynamic API, so it can only be read inside a Suspense
// boundary — that's why this component (not the page) awaits it. The page
// itself never touches request-time data, so its shell can prerender.
export default async function ListingDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = await fetchListingCore(id);
  if (!listing) notFound();

  return (
    <div>
      <div className="h-56 rounded-xl" style={{ background: listing.color }} />
      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">{listing.tag}</p>
      <h1 className="mt-1 text-2xl font-semibold">£{listing.price.toLocaleString()}</h1>
      <p className="text-[var(--text-muted)]">{listing.address}, {listing.area}</p>
      <p className="mt-1 text-sm text-[var(--text-muted)]">{listing.beds} beds · {listing.baths} baths</p>
      <p className="mt-4 leading-relaxed">{listing.description}</p>
    </div>
  );
}
