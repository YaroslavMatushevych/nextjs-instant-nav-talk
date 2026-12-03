"use client";
import { motion } from "framer-motion";
import { ArrowRight, Check, X, LucideIcon } from "lucide-react";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";

interface Props { step?: number; }

function Line({ revealed, tone, Icon, text }: { revealed: boolean; tone: string; Icon: LucideIcon; text: string }) {
  return (
    <motion.span
      initial={false}
      animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 8 }}
      transition={{ duration: 0.3 }}
      className={`flex items-center gap-2 text-[16px] font-semibold ${tone}`}
    >
      <Icon className="w-4 h-4 shrink-0" strokeWidth={3} /> {text}
    </motion.span>
  );
}

export default function SpaAdvantageSlide({ step = 0 }: Props) {
  return (
    <SlideLayout centered>
      <SlideTitle>The SPA Advantage</SlideTitle>

      <div
        className="grid mt-2"
        style={{ gridTemplateColumns: "auto auto 280px", columnGap: "1.5rem", rowGap: "1.5rem", justifyItems: "center" }}
      >
        <div className="flex justify-center">
          <span className="text-[16px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 border border-blue-200 rounded-full px-5 py-2.5">
            SPA
          </span>
        </div>
        <div className="flex items-center justify-center">
          <ArrowRight className="w-5 h-5 text-slate-300" strokeWidth={2.5} />
        </div>
        <div className="flex justify-center">
          <span className="text-[16px] font-black uppercase tracking-widest text-[#b35a3d] bg-[#d97757]/10 border border-[#d97757]/30 rounded-full px-5 py-2.5">
            Server-Rendered
          </span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Line revealed={step > 0} tone="text-emerald-600" Icon={Check} text="Instant nav" />
          <Line revealed={step > 2} tone="text-red-600" Icon={X} text="Slow, heavy first load" />
        </div>
        <div />
        <div className="flex flex-col items-center gap-3">
          <Line revealed={step > 1} tone="text-emerald-600" Icon={Check} text="HTML & SEO" />
          <Line revealed={step > 3} tone="text-red-600" Icon={X} text="Every nav re-runs the route" />
        </div>
      </div>
    </SlideLayout>
  );
}
