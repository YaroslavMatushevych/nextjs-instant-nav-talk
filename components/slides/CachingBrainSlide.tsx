"use client";
import { motion, AnimatePresence } from "framer-motion";
import SlideLayout from "@/components/ui/SlideLayout";

interface Props { step?: number; }

const TIERS = [
  { glow: "#94a3b8", text: "13/14: everything gets cached. You can't tell what." },
  { glow: "#f59e0b", text: "15: fine — nothing gets cached. Ever." },
  { glow: "#2563eb", text: "16: you decide, one component at a time." },
  { glow: "#7c3aed", text: "Result: an instant shell, with only the changing bits streamed in." },
];

export default function CachingBrainSlide({ step = 0 }: Props) {
  const tier = TIERS[step];
  return (
    <SlideLayout centered>
      <AnimatePresence mode="wait">
        <motion.p
          key={tier.text}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="text-[30px] font-black text-center leading-snug max-w-2xl"
          style={{ color: tier.glow }}
        >
          {tier.text}
        </motion.p>
      </AnimatePresence>

      <div className="flex gap-1.5 w-64 mt-8">
        {TIERS.map((t, i) => (
          <div
            key={t.text}
            className="h-1 flex-1 rounded-full transition-colors"
            style={{ background: i <= step ? t.glow : "#e2e8f0" }}
          />
        ))}
      </div>
    </SlideLayout>
  );
}
