"use client";
import { motion } from "framer-motion";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";

export default function ProblemSlide() {
  return (
    <SlideLayout centered>
      <SlideTitle>One Dynamic Read Burns the Whole Route</SlideTitle>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 180 }}
        className="w-[380px] rounded-2xl overflow-hidden shadow-xl border border-slate-200 mt-2 bg-black"
      >
        <div className="py-2.5 px-4 text-center text-[15px] font-black text-white uppercase tracking-wide">
          cookies().get(&quot;session&quot;)
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://i.imgflip.com/wxica.jpg"
          alt="This Is Fine meme: a dog sitting calmly in a room that is on fire"
          className="w-full h-auto block"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="py-2.5 px-4 text-center text-[15px] font-black text-white uppercase tracking-wide"
        >
          the entire route, now dynamic
        </motion.div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
        className="text-[16px] font-bold text-slate-800 mt-5 max-w-lg text-center leading-snug"
      >
        Before Next.js 16, a route is static or dynamic as a whole. Every navigation re-runs the entire tree, even the 95% that never changes.
      </motion.p>
    </SlideLayout>
  );
}
