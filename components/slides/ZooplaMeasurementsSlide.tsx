"use client";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";

// Production builds of the three /demo routes in zoopla-web, inside the real site layout. Real API requests
// only, no artificial delays. Fair setup: the same listing call (force-cache, 30 min) and the same account call
// (sends cookies, never cached) on all three. Real click on a card in view after prefetch settled, fresh load.
// Value = time until the listing is on screen. 3 runs each, 2026-12-03 rebuild.
const ROWS = [
  {
    label: "Classic", value: "159\u2013188 ms", pct: 100, color: "#dc2626",
    note: "cookies make the whole route dynamic, so the server rebuilds the whole page at the click. Data is always fresh.",
  },
  {
    label: "Classic + Prefetch", value: "24\u201333 ms", pct: 17, color: "#b45309",
    note: "the browser already holds the whole page, built before the click, so the click makes no request. Not cached on the server: the copy is stale (account data 13\u201314 s old, kept up to 5 min) and costs six server renders on load.",
  },
  {
    label: "Instant", value: "57\u201374 ms", pct: 38, color: "#16a34a",
    note: "shell prefetched, listing cached. Only the account call, with your current cookies, waits: its data arrives at 185\u2013250 ms, shown at 359\u2013378 ms because React waits 300 ms after a skeleton.",
  },
];

export default function ZooplaMeasurementsSlide() {
  return (
    <SlideLayout centered>
      <SlideTitle>Click to Listing</SlideTitle>

      <div className="w-full max-w-[760px] flex flex-col gap-4 mt-2">
        {ROWS.map((r) => (
          <div key={r.label} className="flex flex-col gap-1">
            <div className="flex items-center gap-4">
              <span className="w-40 text-[15px] font-bold text-slate-800 shrink-0">{r.label}</span>
              <div className="flex-1 h-7 rounded-md bg-slate-100 overflow-hidden">
                <div className="h-full rounded-md" style={{ width: `${r.pct}%`, background: r.color }} />
              </div>
              <span className="w-36 text-right text-[15px] font-mono font-semibold tabular-nums text-slate-900">{r.value}</span>
            </div>
            <p className="text-[12px] text-slate-500 leading-snug pl-[176px]">({r.note})</p>
          </div>
        ))}
      </div>

      <p className="text-[13px] text-slate-500 mt-5 text-center max-w-xl">
        Time until the listing is on screen. All three routes make the same two API calls: the listing (cached 30
        minutes) and the account call (sends your cookies, never cached). Real API, production build, real site
        layout, simplified listing page.
      </p>
    </SlideLayout>
  );
}
