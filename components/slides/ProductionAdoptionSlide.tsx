"use client";
import { motion } from "framer-motion";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";

export default function ProductionAdoptionSlide() {
  return (
    <SlideLayout centered>
      <SlideTitle>The Dev Tool Catches It For You</SlideTitle>

      <div className="flex gap-6 mt-2">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sources/nav-inspector-classic-crop.png"
            alt="Next.js Navigation Inspector, paused on a client navigation from /classic/list to /classic/list/[id], showing the loading shell is empty"
            className="w-[280px] rounded-xl border border-slate-200 shadow-sm"
          />
          <span className="text-[13px] font-bold text-slate-400">/classic — nothing in the shell</span>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sources/nav-inspector-instant-crop.png"
            alt="Next.js Navigation Inspector, paused on a client navigation from /instant/list to /instant/list/[id], showing real content already visible in the shell"
            className="w-[280px] rounded-xl border border-[#d97757] shadow-sm"
          />
          <span className="text-[13px] font-bold text-[#b35a3d]">/instant — the shell already has content</span>
        </motion.div>
      </div>

      <p className="text-[13px] text-slate-500 mt-4 text-center max-w-md">
        This laptop, Next.js DevTools &rarr; Navigation Inspector &rarr; Pause on navigations.
      </p>
    </SlideLayout>
  );
}
