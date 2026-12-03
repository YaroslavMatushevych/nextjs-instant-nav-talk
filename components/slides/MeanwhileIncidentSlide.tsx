"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import SlideLayout, { SlideTitle } from "@/components/ui/SlideLayout";

const events = [
  { date: "Mar 21, 2025", title: "CVE-2025-29927 disclosed", detail: "A spoofed x-middleware-subrequest header made Next.js skip your middleware entirely — including auth checks. CVSS 9.1.", color: "#dc2626" },
  { date: "Mar 23, 2025", title: "Public PoC released", detail: "Same week. A Nuclei scanner template followed within days.", color: "#dc2626" },
  { date: "Fixed in", title: "12.3.5 / 13.5.9 / 14.2.25 / 15.2.3+", detail: "Patch and upgrade if you're anywhere below these.", color: "#16a34a" },
];

export default function MeanwhileIncidentSlide() {
  const [active, setActive] = useState(-1);

  useEffect(() => {
    let i = -1;
    const t = setInterval(() => {
      i += 1;
      setActive(i);
      if (i >= events.length - 1) clearInterval(t);
    }, 450);
    return () => clearInterval(t);
  }, []);

  return (
    <SlideLayout>
      <SlideTitle color="text-red-600">Meanwhile, in Next.js News</SlideTitle>

      <div className="flex-1 flex gap-8 min-h-0 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 180 }}
          className="w-[320px] shrink-0 rounded-2xl overflow-hidden shadow-xl border border-slate-200"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://i.imgflip.com/wxica.jpg"
            alt="This Is Fine meme: a dog sitting calmly in a room that is on fire"
            className="w-full h-auto"
          />
        </motion.div>

        <div className="flex-1 flex flex-col gap-0 min-h-0">
          {events.map((ev, i) => {
            const isActive = active >= i;
            return (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <motion.div
                    animate={{ backgroundColor: isActive ? ev.color : "#e2e8f0", scale: isActive ? 1 : 0.7 }}
                    transition={{ duration: 0.3 }}
                    className="w-3 h-3 rounded-full mt-3.5 shrink-0"
                  />
                  {i < events.length - 1 && (
                    <motion.div
                      className="w-0.5 flex-1 my-1"
                      animate={{ backgroundColor: active >= i + 1 ? ev.color + "50" : "#e2e8f0" }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </div>
                <motion.div
                  animate={{
                    opacity: isActive ? 1 : 0.25,
                    backgroundColor: isActive ? ev.color + "08" : "transparent",
                    borderColor: isActive ? ev.color + "30" : "#e2e8f0",
                  }}
                  transition={{ duration: 0.35 }}
                  className="flex-1 rounded-xl border p-3 mb-2"
                >
                  <div className="text-[12px] font-black tabular-nums mb-0.5" style={{ color: isActive ? ev.color : "#94a3b8" }}>
                    {ev.date}
                  </div>
                  <div className="text-[14px] font-bold text-slate-800 mb-0.5">{ev.title}</div>
                  <div className="text-[12px] text-slate-500 leading-snug">{ev.detail}</div>
                </motion.div>
              </div>
            );
          })}

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: active >= events.length - 1 ? 1 : 0, y: active >= events.length - 1 ? 0 : 8 }}
            transition={{ duration: 0.4 }}
            className="text-[15px] font-black text-slate-900 mt-1 pl-6 leading-snug"
          >
            Cache Components will stream your dashboard in instantly. For about two years, one fake header could also skip logging into it entirely.
          </motion.p>
        </div>
      </div>
    </SlideLayout>
  );
}
