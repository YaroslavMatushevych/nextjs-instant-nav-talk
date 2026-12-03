"use client";
import { motion } from "framer-motion";
import SlideLayout from "@/components/ui/SlideLayout";

export default function ClosingSlide() {
  return (
    <SlideLayout centered>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[500px] h-[500px] bg-orange-400/[0.06] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center gap-3 max-w-3xl w-full">
        <div className="flex flex-col gap-0.5">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-[26px] font-black tracking-tight text-slate-900 leading-tight max-w-2xl"
          >
            The server still renders everything.
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-[19px] font-black tracking-tight bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#d97757] bg-clip-text text-transparent leading-snug"
          >
            It just stopped repeating the parts that don&apos;t change.
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[28px] font-black text-slate-900"
        >
          Questions?
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.65 }}
          className="flex flex-col items-center gap-2"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fyaroslav-matushevych&color=0f172a&bgcolor=ffffff&qzone=1"
            alt="LinkedIn QR code"
            width={150}
            height={150}
            className="rounded-2xl shadow-md border border-slate-200"
          />
          <div className="flex flex-col items-center gap-0.5">
            <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400">LinkedIn</span>
            <span className="text-[22px] font-black text-slate-900">Yaroslav Matushevych</span>
            <span className="text-[15px] text-slate-500 font-medium">Senior Software Engineer</span>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
