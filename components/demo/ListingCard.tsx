import { BedDouble, Bath, Ruler, Home } from "lucide-react";
import clsx from "clsx";
import NavSyncLink from "@/components/demo/NavSyncLink";
import { Listing } from "@/lib/demo/data";

const TAG_STYLES: Record<NonNullable<Listing["tag"]>, string> = {
  New: "bg-emerald-600 text-white",
  Reduced: "bg-rose-600 text-white",
  "Under Offer": "bg-slate-700 text-white",
};

export default function ListingCard({ listing, href, liveBadge }: { listing: Listing; href: string; liveBadge?: React.ReactNode }) {
  return (
    <NavSyncLink href={href} className="group block rounded-xl border border-slate-200 bg-white overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all">
      <div className={clsx("h-36 relative bg-gradient-to-br flex items-center justify-center", listing.gradient)}>
        <Home size={32} className="text-white/50" strokeWidth={1.5} />
        {listing.tag && (
          <span className={clsx("absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded", TAG_STYLES[listing.tag])}>
            {listing.tag}
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col gap-1.5">
        <div className="text-[17px] font-bold text-slate-900">{listing.price}</div>
        <div className="text-[13px] text-slate-500 truncate">{listing.address}</div>
        <div className="flex items-center gap-3 text-[12px] text-slate-500 pt-0.5">
          <span className="flex items-center gap-1"><BedDouble size={14} />{listing.beds}</span>
          <span className="flex items-center gap-1"><Bath size={14} />{listing.baths}</span>
          <span className="flex items-center gap-1"><Ruler size={14} />{listing.sqft} sqft</span>
        </div>
        <div className="flex items-center justify-between pt-1.5 mt-1 border-t border-slate-100">
          <span className="text-[11px] text-slate-400">{listing.agent}</span>
          {liveBadge}
        </div>
      </div>
    </NavSyncLink>
  );
}
