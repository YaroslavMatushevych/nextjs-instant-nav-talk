"use client";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";

// Numbers: production builds of the /demo routes in zoopla-web, 3 fresh runs each (see ZooplaMeasurementsSlide).
const COLS = [
  {
    name: "Classic",
    color: "#dc2626",
    config: "cacheComponents off",
    link: "prefetch={false}",
    prefetched: "nothing",
    cookies: "read at the click: always fresh",
    cache: "none for the page",
    click: "waits for the server: 159–188 ms",
  },
  {
    name: "Classic + Prefetch",
    color: "#b45309",
    config: "cacheComponents off",
    link: "prefetch={true}",
    prefetched: "whole page, one render per visible card",
    cookies: "read at prefetch: stale copy (13–14 s old, kept up to 5 min)",
    cache: "browser copy only",
    click: "reads the copy, no request: 24–33 ms",
  },
  {
    name: "Instant",
    color: "#16a34a",
    config: "cacheComponents + partialPrefetching on",
    link: "default <Link>",
    prefetched: "one shell, shared by all cards",
    cookies: "read after the click: always fresh",
    cache: "shell + listing; cookie parts never",
    click: "frame 27–45 ms, fresh data streams in",
  },
];

const ROWS: { label: string; key: keyof (typeof COLS)[number] }[] = [
  { label: "Config", key: "config" },
  { label: "Link", key: "link" },
  { label: "Prefetched", key: "prefetched" },
  { label: "Cookies", key: "cookies" },
  { label: "Cached", key: "cache" },
  { label: "Click", key: "click" },
];

export default function ThreeNavigationsSlide() {
  return (
    <SlideLayout centered>
      <SlideTitle>Three Ways to Navigate</SlideTitle>

      <div className="w-full max-w-[900px] mt-0 grid grid-cols-[90px_repeat(3,1fr)] gap-x-3 gap-y-1.5 items-stretch">
        <div />
        {COLS.map((c) => (
          <div key={c.name} className="rounded-md px-3 py-2 text-[15px] font-black text-white text-center" style={{ background: c.color }}>
            {c.name}
          </div>
        ))}
        {ROWS.map((r) => (
          <div key={r.label} className="contents">
            <div className="text-[12px] font-bold uppercase tracking-wide text-slate-500 self-center">{r.label}</div>
            {COLS.map((c) => (
              <div
                key={c.name + r.label}
                className={`rounded-md bg-slate-50 px-3 py-1.5 text-[12.5px] leading-snug text-slate-800 ${r.key === "link" || r.key === "config" ? "font-mono" : ""}`}
              >
                {c[r.key]}
              </div>
            ))}
          </div>
        ))}
      </div>

      <p className="mt-3 text-[15px] font-bold text-slate-900 text-center">
        Instant = cached shell + fresh cookie data. The whole page is not cached.
      </p>
    </SlideLayout>
  );
}
