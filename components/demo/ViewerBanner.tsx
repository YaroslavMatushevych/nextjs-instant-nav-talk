import { Heart } from "lucide-react";
import clsx from "clsx";
import { fetchViewerContext } from "@/lib/demo/data";

/** Per-request, never cached: cookies/headers-driven personalization, mirrors zoopla-web's PersonalizationExtras. */
export default async function ViewerBanner({ id }: { id: string }) {
  const { variant, savedByYou } = await fetchViewerContext(id);
  return (
    <div className="flex items-center gap-2 rounded-lg border border-[#d97757]/25 bg-[#d97757]/[0.06] px-3 py-2 text-[12px] text-[#b35a3d] w-full max-w-sm">
      <Heart size={14} className={clsx(savedByYou ? "fill-[#b35a3d]" : "")} />
      <span>{savedByYou ? "Saved by you" : "Not saved yet"} &middot; variant: {variant}</span>
    </div>
  );
}
