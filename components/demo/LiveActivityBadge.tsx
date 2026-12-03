import { Eye } from "lucide-react";
import { fetchLiveActivity } from "@/lib/demo/data";

/** Per-request, never cached: how many people are viewing this listing right now. */
export default async function LiveActivityBadge({ id }: { id: string }) {
  const { viewingNow } = await fetchLiveActivity(id);
  return (
    <span className="flex items-center gap-1 text-[11px] font-medium text-[#b35a3d]">
      <Eye size={12} />
      {viewingNow} viewing
    </span>
  );
}
