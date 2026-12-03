"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Rows3, Database, Ban } from "lucide-react";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

interface Props { step?: number; }

const ITEMS = [
  {
    icon: Rows3, tone: "#2563eb", label: "Stream it",
    code: `<Suspense fallback={<AccountSkeleton />}>
  <Account /> {/* cookies + API call, never cached */}
</Suspense>`,
    use: "Use for the part that needs your cookies or fresh data, like the account call. The rest of the page does not wait for it.",
  },
  {
    icon: Database, tone: "#7c3aed", label: "Cache it",
    code: `async function CachedListing({ id }) {
  "use cache"
  return <ListingView id={id} /> // the listing API call
}`,
    use: "Use when the data does not depend on cookies, headers, or the signed-in user, like the listing. It goes in the shell.",
  },
  {
    icon: Ban, tone: "#dc2626", label: "Block it, deliberately",
    code: `// page.tsx or layout.tsx
export const instant = false`,
    use: "Use when this route may block, the old behavior, and you are not ready to fix it yet. It only turns off the instant check.",
  },
];

export default function WaysToFixSlide({ step = 0 }: Props) {
  const item = ITEMS[step];
  return (
    <SlideLayout>
      <SlideTitle>Stream, Cache, or Block</SlideTitle>
      <p className="text-[14px] text-slate-500 leading-relaxed -mt-3 mb-1 max-w-xl">
        cacheComponents: true turns every cookie read and uncached call in a route into an explicit choice. The old model
        asked for no choice and showed no error: one cookies() call silently made the whole route dynamic. Stream is the same as
        old streaming, Cache is new, and Block opts a route back into the old blocking behavior on purpose.
      </p>

      <div className="flex-1 flex flex-col justify-center gap-4 min-h-0 max-w-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              <item.icon className="w-6 h-6" style={{ color: item.tone }} strokeWidth={2.5} />
              <span className="text-[22px] font-black text-slate-900">{item.label}</span>
            </div>
            <CodeBlock lang="typescript" compact>{item.code}</CodeBlock>
            <p className="text-[13px] text-slate-500 leading-relaxed">{item.use}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-1.5 mt-1">
          {ITEMS.map((it, i) => (
            <div
              key={it.label}
              className="h-1 flex-1 rounded-full transition-colors"
              style={{ background: i <= step ? it.tone : "#e2e8f0" }}
            />
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
