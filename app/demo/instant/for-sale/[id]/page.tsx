import { Suspense } from "react";
import { notFound } from "next/navigation";
import DemoMasthead from "@/components/demo/DemoMasthead";
import ListingDetails from "@/components/demo/ListingDetails";
import ViewerBanner from "@/components/demo/ViewerBanner";
import { ViewerBannerSkeleton } from "@/components/demo/Skeletons";
import { fetchListingCore, Listing, LISTINGS } from "@/lib/demo/data";

// Known ahead of time: every listing id gets its cached data baked into the
// static shell at build/first-compile, so the expensive fetch never runs
// again on the request path.
export function generateStaticParams() {
  return LISTINGS.map((l) => ({ id: l.id }));
}

async function getCachedListingData(id: string): Promise<Listing | undefined> {
  "use cache";
  return fetchListingCore(id);
}

// The cached listing (price, photos, description) is awaited directly here,
// with no Suspense boundary around it: "use cache" is what makes it part of
// the static shell, not streaming. Only the personalization banner below,
// which reads cookies()/headers() per request, gets its own Suspense — a
// sibling to the shell, never nested inside it, so it can never gate the
// cached content behind its own slower resolution.
export default async function InstantListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = await getCachedListingData(id);
  if (!listing) notFound();

  return (
    <div className="h-full flex flex-col bg-[#f8fafc]">
      <DemoMasthead mode="instant" />
      <ListingDetails
        listing={listing}
        backHref="/demo/instant/for-sale"
        viewerSlot={
          <Suspense fallback={<ViewerBannerSkeleton />}>
            <ViewerBanner id={id} />
          </Suspense>
        }
      />
    </div>
  );
}
