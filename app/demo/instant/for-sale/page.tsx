import { Suspense } from "react";
import DemoMasthead from "@/components/demo/DemoMasthead";
import ListingCard from "@/components/demo/ListingCard";
import LiveActivityBadge from "@/components/demo/LiveActivityBadge";
import { LiveBadgeSkeleton } from "@/components/demo/Skeletons";
import { fetchListingsCore, Listing } from "@/lib/demo/data";

// The expensive search fetch is identical to every visitor, so it's cached
// and joins the prerendered shell — the grid never blocks on it.
async function getCachedListings(): Promise<Listing[]> {
  "use cache";
  return fetchListingsCore();
}

export default async function InstantForSalePage() {
  const listings = await getCachedListings();

  return (
    <div className="h-full flex flex-col bg-[#f8fafc]">
      <DemoMasthead mode="instant" />
      <div className="flex-1 overflow-y-auto p-3 grid grid-cols-3 gap-3">
        {listings.map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            href={`/demo/instant/for-sale/${listing.id}`}
            liveBadge={
              <Suspense fallback={<LiveBadgeSkeleton />}>
                <LiveActivityBadge id={listing.id} />
              </Suspense>
            }
          />
        ))}
      </div>
    </div>
  );
}
