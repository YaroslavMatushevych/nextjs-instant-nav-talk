"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import clsx from "clsx";

interface SlideLayoutProps {
  children: ReactNode;
  className?: string;
  centered?: boolean;
  dark?: boolean;
}

export default function SlideLayout({ children, className, centered, dark }: SlideLayoutProps) {
  return (
    <div className={clsx(
      "w-full h-full flex flex-col overflow-hidden relative",
      dark ? "bg-[#0d1117]" : "bg-[#f8fafc]",
      centered && "items-center justify-center",
      className
    )}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[480px] h-[480px] bg-orange-400/[0.07] rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[400px] h-[400px] bg-violet-400/[0.05] rounded-full blur-[120px]" />
      </div>
      <div className={clsx(
        "relative z-10 w-full h-full flex flex-col px-10 py-5",
        centered && "items-center justify-center"
      )}>
        {children}
      </div>
    </div>
  );
}

export function SlideTitle({ children, color = "text-slate-900" }: { children: ReactNode; color?: string }) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={clsx("text-[38px] font-bold tracking-tight mb-4 leading-tight", color)}
    >
      {children}
    </motion.h1>
  );
}

export function SlideLead({ children }: { children: ReactNode }) {
  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.08 }}
      className="text-[15px] text-slate-500 mb-3 leading-snug"
    >
      {children}
    </motion.p>
  );
}

export function Card({ children, accent, className }: { children: ReactNode; accent?: string; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx("bg-white border border-slate-200 rounded-2xl p-4 shadow-sm", className)}
      style={accent ? { borderLeftColor: accent, borderLeftWidth: 3 } : undefined}
    >
      {children}
    </motion.div>
  );
}

export function StatBadge({ label, tone = "neutral" }: { label: string; tone?: "neutral" | "claude" | "green" | "red" | "violet" }) {
  const styles = {
    neutral: "bg-slate-50 text-slate-600 border-slate-200",
    claude: "bg-[#d97757]/10 text-[#b35a3d] border-[#d97757]/30",
    green: "bg-green-50 text-green-700 border-green-200",
    red: "bg-red-50 text-red-600 border-red-200",
    violet: "bg-violet-50 text-violet-700 border-violet-200",
  };
  return (
    <span className={clsx("inline-flex px-3 py-1 rounded-full text-xs font-bold tracking-wide border", styles[tone])}>
      {label}
    </span>
  );
}
