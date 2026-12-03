"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, MousePointer2, MousePointerClick } from "lucide-react";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

interface Props { step?: number; }

const ITEMS = [
  {
    icon: Eye, tone: "#f59e0b", label: "Viewport: Next.js's default",
    body: "Fires the instant a link is in the viewport, checked on load, not on a scroll gesture. If every link already fits on screen, they all prefetch at once, clicked or not.",
    code: `<Link href="/listing/1">Listing 1</Link>
// no prefetch prop, viewport-triggered by default`,
  },
  {
    icon: MousePointer2, tone: "#16a34a", label: "Hover",
    body: "prefetch={false} turns off mouseenter and touchstart too, not just viewport. Flip it to null on hover instead. Correlates with real intent, roughly a 100 to 300ms head start.",
    code: `const [active, setActive] = useState(false);
<Link href="/listing/1" prefetch={active ? null : false}
  onMouseEnter={() => setActive(true)}>Listing 1</Link>`,
  },
  {
    icon: MousePointerClick, tone: "#64748b", label: "Click only, no prefetch",
    body: "The click is the navigation. Zero waste, zero head start, and a full cold request every time.",
    code: `<a href={href} onClick={handleNavigate}>Listing 1</a>
// no next/link at all, zoopla-web's listing cards, today
// same result as <Link href={href} prefetch={false}>`,
  },
];

export default function PrefetchTriggerSlide({ step = 0 }: Props) {
  const item = ITEMS[step];
  return (
    <SlideLayout>
      <SlideTitle>Viewport, Hover, or Click</SlideTitle>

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
            <p className="text-[15px] text-slate-600 leading-relaxed">{item.body}</p>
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
