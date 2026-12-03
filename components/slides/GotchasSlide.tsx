"use client";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, ServerCog, EyeOff, ShieldAlert } from "lucide-react";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

interface Props { step?: number; }

const ITEMS = [
  {
    icon: RotateCcw, tone: "#dc2626", label: "Cache invalidation is explicit",
    code: `revalidateTag('tasks')             // ✗ deprecated
revalidateTag('tasks', 'max')      // ✓ needs a cacheLife profile now`,
  },
  {
    icon: ServerCog, tone: "#7c3aed", label: "Node.js runtime required",
    code: `export const runtime = 'edge'      // ✗ no longer supported`,
  },
  {
    icon: EyeOff, tone: "#d97757", label: "Routes don't unmount",
    code: `// <Activity> hides the previous route with display: none
// dropdowns, dialogs, and tests that assumed unmount-on-navigate
// need a second look`,
  },
  {
    icon: ShieldAlert, tone: "#475569", label: "Sync I/O still fails the build",
    code: `export const instant = false       // opts OUT of validation
new Date()                         // ✗ still fails the prerender anyway`,
  },
];

export default function GotchasSlide({ step = 0 }: Props) {
  const item = ITEMS[step];
  return (
    <SlideLayout>
      <SlideTitle>What Doesn&rsquo;t Get Easier</SlideTitle>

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
