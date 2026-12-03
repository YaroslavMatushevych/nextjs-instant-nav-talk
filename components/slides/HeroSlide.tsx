"use client";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import SlideLayout from "@/components/ui/SlideLayout";

export default function HeroSlide() {
  return (
    <SlideLayout centered>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] bg-orange-400/[0.06] rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center gap-4 max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
          className="flex items-center gap-2.5"
        >
          <Zap className="w-5 h-5 text-[#d97757]" fill="#d97757" strokeWidth={1.5} />
          <span className="text-[14px] font-bold tracking-widest uppercase text-[#d97757]">Next.js 16</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-[46px] font-black tracking-tight text-slate-900 leading-[1.05]"
        >
          Instant Navigations
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-[18px] text-slate-500 font-medium max-w-2xl"
        >
          How Next.js Makes Server-Rendered Apps Feel Like SPAs
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="flex items-center gap-3 mt-1"
        >
          <div className="w-11 h-11 rounded-full bg-slate-900 flex items-center justify-center text-white text-[18px] font-black shrink-0">
            Y
          </div>
          <div className="text-left">
            <div className="text-[18px] font-black text-slate-900 leading-tight">Yaroslav Matushevych</div>
            <div className="text-[13px] text-slate-500 font-medium">Senior Software Engineer</div>
            <div className="text-[12px] text-slate-400 mt-0.5">Monthly JS Meetup · 2026</div>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
