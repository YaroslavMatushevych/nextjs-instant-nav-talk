import DemoMasthead from "@/components/demo/DemoMasthead";
import ListingCard from "@/components/demo/ListingCard";
import { Eye } from "lucide-react";
import { fetchListingsCore, fetchLiveActivity } from "@/lib/demo/data";

// Classic: one function, nothing returns until every read — cached-able or
// not — has resolved. This is what makes the whole route dynamic and blocking.
export default async function ClassicForSalePage() {
  const listings = await fetchListingsCore();
  const activity = await Promise.all(listings.map((l) => fetchLiveActivity(l.id)));

  return (
    <div className="h-full flex flex-col bg-[#f8fafc]">
      <DemoMasthead mode="classic" />
      <div className="flex-1 overflow-y-auto p-3 grid grid-cols-3 gap-3">
        {listings.map((listing, i) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            href={`/demo/classic/for-sale/${listing.id}`}
            liveBadge={
              <span className="flex items-center gap-1 text-[11px] font-medium text-[#b35a3d]">
                <Eye size={12} />
                {activity[i].viewingNow} viewing
              </span>
            }
          />
        ))}
      </div>
    </div>
  );
}
