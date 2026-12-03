import { notFound } from "next/navigation";
import DemoMasthead from "@/components/demo/DemoMasthead";
import ListingDetails from "@/components/demo/ListingDetails";
import { fetchListingCore, fetchViewerContext } from "@/lib/demo/data";

// Classic: the real zoopla-web "before" shape — one function that awaits the
// expensive listing fetch, then cookies/headers-driven personalization,
// sequentially, before returning any JSX.
export default async function ClassicListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = await fetchListingCore(id);
  if (!listing) notFound();
  const viewer = await fetchViewerContext(id);

  return (
    <div className="h-full flex flex-col bg-[#f8fafc]">
      <DemoMasthead mode="classic" />
      <ListingDetails
        listing={listing}
        backHref="/demo/classic/for-sale"
        viewerSlot={
          <div className="flex items-center gap-2 rounded-lg border border-[#d97757]/25 bg-[#d97757]/[0.06] px-3 py-2 text-[12px] text-[#b35a3d] w-full max-w-sm">
            {viewer.savedByYou ? "Saved by you" : "Not saved yet"} &middot; variant: {viewer.variant}
          </div>
        }
      />
    </div>
  );
}
