import Link from "next/link";
import type { Listing } from "@/lib/data";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/listings/${listing.id}`}
      prefetch={false}
      className="block overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="h-32" style={{ background: listing.color }} />
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">{listing.tag}</p>
        <p className="mt-1 font-semibold">£{listing.price.toLocaleString()}</p>
        <p className="text-sm text-[var(--text-muted)]">{listing.address}</p>
        <p className="text-sm text-[var(--text-muted)]">{listing.area}</p>
        <p className="mt-2 text-xs text-[var(--text-muted)]">{listing.beds} beds · {listing.baths} baths</p>
      </div>
    </Link>
  );
}
