import clsx from "clsx";

export default function DemoMasthead({ mode }: { mode: "classic" | "instant" }) {
  const isInstant = mode === "instant";
  return (
    <div className={clsx("flex items-center justify-between px-4 py-2.5 border-b", isInstant ? "bg-white border-[#d97757]/20" : "bg-white border-slate-200")}>
      <div className="flex items-center gap-2">
        <span className="text-[15px] font-black tracking-tight text-slate-900">zoopla<span className="text-[#845ef7]">.</span></span>
        <span className={clsx("text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border", isInstant ? "bg-[#d97757]/10 text-[#b35a3d] border-[#d97757]/30" : "bg-slate-50 text-slate-500 border-slate-200")}>
          {isInstant ? "instant · after" : "classic · before"}
        </span>
      </div>
      <div className="flex-1 max-w-[220px] mx-3">
        <div className="h-6 rounded-md bg-slate-100 border border-slate-200 text-[11px] text-slate-400 flex items-center px-2 truncate">
          for-sale/london
        </div>
      </div>
    </div>
  );
}
