"use client";
import { AnimatePresence, motion } from "framer-motion";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

const BEFORE_CODE = `const nextConfig: NextConfig = {}`;

const AFTER_CODE = `const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}`;

const LINKS = ["/listing/1", "/listing/2", "/listing/3", "/listing/4"];

interface Props { step?: number; }

export default function PrefetchShiftSlide({ step = 0 }: Props) {
  return (
    <SlideLayout>
      <SlideTitle>Prefetch Moves From Link to Route</SlideTitle>

      <div className="flex-1 flex flex-col gap-4 min-h-0 pt-1">
        <div className="flex-1 min-h-0 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {step === 0 ? (
              <motion.div
                key="before"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-center gap-5"
              >
                <span className="text-[13px] font-bold uppercase tracking-wide text-red-600">
                  Before: one request per link
                </span>
                <div className="flex items-start gap-8">
                  {LINKS.map((href, i) => (
                    <div key={href} className="flex flex-col items-center gap-2">
                      <div className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[12px] font-mono text-slate-600 shadow-sm">
                        {href}
                      </div>
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 20, opacity: 1 }}
                        transition={{ delay: 0.15 + i * 0.1, duration: 0.25 }}
                        className="w-px bg-red-300"
                      />
                      <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-[11px] font-bold text-red-600"
                      >
                        prefetch
                      </motion.div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="after"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-[13px] font-bold uppercase tracking-wide text-violet-600 mb-3">
                  After: one shared shell per route
                </span>
                <div className="flex items-center gap-8">
                  {LINKS.map((href) => (
                    <div key={href} className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[12px] font-mono text-slate-600 shadow-sm">
                      {href}
                    </div>
                  ))}
                </div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                  className="w-[calc(100%-2rem)] max-w-sm h-3 border-l-2 border-r-2 border-b-2 border-violet-300 rounded-b-md origin-top"
                />
                <div className="w-px h-4 bg-violet-300" />
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 220 }}
                  className="px-4 py-2 rounded-xl bg-violet-50 border border-violet-300 text-[13px] font-bold text-violet-700"
                >
                  shared shell for /listing/[id]
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <CodeBlock title="next.config.ts" lang="typescript" compact>{step === 1 ? AFTER_CODE : BEFORE_CODE}</CodeBlock>

        <p className="text-[15px] text-slate-700 leading-relaxed text-center">
          {step === 1
            ? "partialPrefetching prefetches one shell per route — rendered down to whatever's known synchronously from the URL, or marked 'use cache' — and reuses it across every link. The dynamic part streams in via Suspense after the click."
            : "This is the default prefetch behavior with no config at all. There was no flag to change it until partialPrefetching in 16.3."}
        </p>

        <div className="flex gap-1.5">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="h-1 flex-1 rounded-full transition-colors"
              style={{ background: i > step ? "#e2e8f0" : i === 0 ? "#dc2626" : "#7c3aed" }}
            />
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
