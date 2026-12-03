"use client";
import { motion } from "framer-motion";

interface CodeBlockProps {
  title?: string;
  lang?: string;
  children: string;
  delay?: number;
  className?: string;
  compact?: boolean;
}

// Placeholder characters used to protect quoted strings from later regex passes.
// U+E000/U+E001 are Unicode Private Use Area code points — never appear in real
// source code, and are not letters, digits, "#", or "/", so none of the other
// highlighting rules below can accidentally match them.
const MARK = "";
const STOP = "";

function highlight(code: string): string {
  // Pull quoted strings out FIRST and replace with an inert placeholder. This matters
  // for two reasons: (1) so later passes (comments, keywords, capitalized words,
  // digits) can't match text that happens to live inside a string, and (2) so the
  // string pass's own inserted markup (e.g. the literal "#c3e88d" in its span's style
  // attribute) can't be re-matched by the comment-detecting "#" rule that runs after
  // it and corrupt the resulting HTML — which is exactly what used to happen whenever
  // a quoted string containing a capitalized word or an "&" made it onto a slide.
  const strings: string[] = [];
  let out = code.replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g, (match) => {
    const marker = MARK.repeat(strings.length) + STOP;
    strings.push(match);
    return marker;
  });

  out = out
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/(#[^\n]*|\/\/[^\n]*)/g, '<span style="color:#6a9955;font-style:italic">$1</span>')
    .replace(/\b(import|export|from|const|let|var|async|await|return|throw|if|else|try|catch|new|class|def|for|in|of|function|require|module|yield)\b/g, '<span style="color:#c792ea">$1</span>')
    .replace(/^(---)$/gm, '<span style="color:#f78c6c">$1</span>')
    .replace(/\b([A-Z][a-zA-Z0-9]+)\b/g, '<span style="color:#ffcb6b">$1</span>')
    .replace(/\b(\d+)\b/g, '<span style="color:#f78c6c">$1</span>');

  return out.replace(new RegExp(`${MARK}*${STOP}`, "g"), (marker) => {
    const idx = marker.length - 1;
    const raw = strings[idx].replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return `<span style="color:#c3e88d">${raw}</span>`;
  });
}

export default function CodeBlock({ title, lang = "bash", children, delay = 0, className = "", compact = false }: CodeBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col min-h-0 ${className}`}
    >
      {title && (
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800 border-b border-slate-700">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            </div>
            <span className="text-xs text-white/70 font-mono ml-1">{title}</span>
          </div>
          <span className="text-[10px] text-white/40 font-mono uppercase tracking-wider">{lang}</span>
        </div>
      )}
      <div className={`bg-[#0d1117] overflow-auto flex-1 min-h-0 ${compact ? "p-3" : "p-5"}`}>
        <pre className={`leading-relaxed font-mono text-slate-200 ${compact ? "text-[13px]" : "text-[15px]"}`}>
          <code dangerouslySetInnerHTML={{ __html: highlight(children) }} />
        </pre>
      </div>
    </motion.div>
  );
}
