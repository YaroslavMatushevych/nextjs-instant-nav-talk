import { BedDouble, Bath, Ruler, Home } from "lucide-react";
import clsx from "clsx";
import NavSyncLink from "@/components/demo/NavSyncLink";
import { Listing } from "@/lib/demo/data";

export default function ListingDetails({ listing, backHref, viewerSlot }: { listing: Listing; backHref: string; viewerSlot: React.ReactNode }) {
  return (
    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
      <NavSyncLink href={backHref} className="text-[12px] text-slate-400 hover:text-slate-600 w-fit">&larr; Back to results</NavSyncLink>
      <div className={clsx("h-40 rounded-xl bg-gradient-to-br flex items-center justify-center", listing.gradient)}>
        <Home size={40} className="text-white/50" strokeWidth={1.5} />
      </div>
      <div className="text-[22px] font-bold text-slate-900">{listing.price}</div>
      <div className="text-[14px] text-slate-500">{listing.address}</div>
      <div className="flex items-center gap-4 text-[13px] text-slate-600">
        <span className="flex items-center gap-1"><BedDouble size={15} />{listing.beds} beds</span>
        <span className="flex items-center gap-1"><Bath size={15} />{listing.baths} baths</span>
        <span className="flex items-center gap-1"><Ruler size={15} />{listing.sqft} sqft</span>
      </div>
      {viewerSlot}
      <p className="text-[13px] text-slate-600 leading-relaxed pt-1">{listing.description}</p>
      <div className="text-[11px] text-slate-400 pt-1">Listed by {listing.agent}</div>
    </div>
  );
}
