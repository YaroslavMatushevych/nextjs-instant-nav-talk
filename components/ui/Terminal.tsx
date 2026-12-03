"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import clsx from "clsx";

interface TerminalProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

// A plain terminal window — not a code-editor mockup. No filename tab, no
// language badge, just the three window dots real terminal apps render.
export default function Terminal({ children, className, delay = 0 }: TerminalProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={clsx("rounded-lg overflow-hidden border border-black/40 shadow-lg bg-[#1a1a1a] shrink-0", className)}
    >
      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#2b2b2b]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
      </div>
      <div className="px-4 py-3 font-mono text-[13px] leading-relaxed text-[#e5e5e5]">
        {children}
      </div>
    </motion.div>
  );
}

export function TerminalLine({ children, prompt = true }: { children: ReactNode; prompt?: boolean }) {
  return (
    <div className="whitespace-pre-wrap break-all">
      {prompt && <span className="text-[#5af78e] mr-1.5">$</span>}
      {children}
    </div>
  );
}

export function TerminalOutput({ children }: { children: ReactNode }) {
  return <div className="text-[#a0a0a0] whitespace-pre-wrap break-all">{children}</div>;
}
