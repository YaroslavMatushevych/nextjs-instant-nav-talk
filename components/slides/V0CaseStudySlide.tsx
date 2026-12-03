"use client";
import { motion } from "framer-motion";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";

export default function V0CaseStudySlide() {
  return (
    <SlideLayout centered>
      <SlideTitle>v0.app&rsquo;s Navigation Times, In Production</SlideTitle>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white p-4"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/sources/v0-graph.png"
          alt="v0.app page navigation times in production, May 19 to June 9. Median navigation time drops from ~300ms to ~100ms the day fixes shipped."
          className="w-full h-auto"
        />
      </motion.div>

      <p className="text-[14px] text-slate-500 mt-3 text-center">
        v0.app&rsquo;s own production navigation times, median (p50) down from ~300ms to ~100ms &mdash; nextjs.org/blog/making-v0-navigations-instant
      </p>
    </SlideLayout>
  );
}
