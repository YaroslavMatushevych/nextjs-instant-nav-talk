"use client";
import { motion, AnimatePresence } from "framer-motion";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";

interface Props { step?: number; }

const ITEMS = [
  {
    title: "It was already downloaded before the click",
    body: "When cards scroll into view, the browser fetches the route\u2019s shell once, shared by every card. Open the Network tab and filter by _rsc.",
  },
  {
    title: "Only the part that needs your cookies waits",
    body: "The account call sends your cookies and is never cached. The data arrives 185 to 250 ms after the click, and the box shows at 359 to 378 ms, because React shows a box 300 ms after its skeleton appeared. The rest of the page does not wait for it.",
  },
  {
    title: "Classic waits for everything",
    body: "The whole route is dynamic because of the cookies, so the whole page is rebuilt on the server: 159 to 188 ms in my runs. With the default prefetch, a dynamic page is skipped: only 850 bytes of route structure come back.",
  },
  {
    title: "Full prefetch is fast, but stale and costly",
    body: "prefetch={true} builds every page ahead of the click, so the click takes 24 to 33 ms. The cost: six full server renders on load, and a page built from the cookies and data of prefetch time (the account box was 13 to 14 seconds old, and a login in between is missing).",
  },
];

const APPS = [
  {
    href: "http://localhost:3002/demo/classic/",
    port: "3002",
    label: "Classic",
    detail: "no cache · no prefetch",
    color: "#dc2626",
  },
  {
    href: "http://localhost:3003/demo/classic-prefetch/",
    port: "3003",
    label: "Classic + Prefetch",
    detail: "no cache · prefetch={true}: whole page prefetched",
    color: "#b45309",
  },
  {
    href: "http://localhost:3000/demo/instant/",
    port: "3000",
    label: "Instant",
    detail: "cache components · partial prefetching",
    color: "#16a34a",
  },
];

export default function NavigationMechanicsSlide({ step = 0 }: Props) {
  const item = ITEMS[step];
  return (
    <SlideLayout>
      <SlideTitle>What Happens When You Click</SlideTitle>

      <div className="flex-1 flex items-center gap-10 min-h-0 pt-2">
        <div className="flex flex-col gap-4 max-w-sm shrink-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-2"
            >
              <span className="w-9 h-9 rounded-full bg-slate-900 text-white text-[15px] font-black flex items-center justify-center">
                {step + 1}
              </span>
              <p className="text-[22px] font-black text-slate-900 leading-snug">{item.title}</p>
              <p className="text-[15px] text-slate-500 leading-snug">{item.body}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-1.5 w-64 mt-2">
            {ITEMS.map((it, i) => (
              <div
                key={it.title}
                className="h-1 flex-1 rounded-full transition-colors"
                style={{ background: i <= step ? "#d97757" : "#e2e8f0" }}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center gap-3 min-w-0">
          <p className="text-[13px] font-semibold text-slate-700 tracking-wide uppercase">
            Live — click through for real
          </p>
          <div className="w-full max-w-[420px] flex flex-col gap-3">
            {APPS.map((app) => (
              <a
                key={app.href}
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
              >
                <span className="flex flex-col">
                  <span className="text-[16px] font-bold text-slate-900">{app.label}</span>
                  <span className="text-[12px] text-slate-500">{app.detail}</span>
                </span>
                <span
                  className="text-[13px] font-mono font-semibold px-3 py-1 rounded-full"
                  style={{ color: app.color, background: `${app.color}1a` }}
                >
                  localhost:{app.port}
                </span>
              </a>
            ))}
          </div>
          <p className="text-[12px] text-slate-400 text-center max-w-md pt-1">
            Three routes in the real zoopla-web repo, production builds &mdash; same six real
            listings, real API requests only, real site layout, simplified listing page.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
