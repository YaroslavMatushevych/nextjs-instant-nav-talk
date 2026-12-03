"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HeroSlide from "./slides/HeroSlide";
import ProblemSlide from "./slides/ProblemSlide";
import SpaAdvantageSlide from "./slides/SpaAdvantageSlide";
import PrefetchShiftSlide from "./slides/PrefetchShiftSlide";
import BeforeAfterDiffSlide from "./slides/BeforeAfterDiffSlide";
import WaysToFixSlide from "./slides/WaysToFixSlide";
import PrefetchTriggerSlide from "./slides/PrefetchTriggerSlide";
import ThreeNavigationsSlide from "./slides/ThreeNavigationsSlide";
import NavigationMechanicsSlide from "./slides/NavigationMechanicsSlide";
import ZooplaMeasurementsSlide from "./slides/ZooplaMeasurementsSlide";
import V0CaseStudySlide from "./slides/V0CaseStudySlide";
import ClosingSlide from "./slides/ClosingSlide";

const slides: { id: string; label: string; component: React.ReactElement; steps?: number; render?: (step: number) => React.ReactElement; autoAdvanceMs?: number; notes: string }[] = [
  {
    id: "hero", label: "Intro", component: <HeroSlide />,
    notes: "Thanks for having me. Tonight's talk is Instant Navigations: how Next.js makes server-rendered apps feel like SPAs. The short version of where we're going: client-side navigation has always been the SPA's one real advantage over a server-rendered app. Click a link, see the next page instantly, no round trip. Next.js 16 closes almost all of that gap without giving up streaming, caching, or Server Components. I'm going to show you exactly how, and then I'm going to show you the actual mechanism running on a real property-search app on this laptop, not a diagram claiming it works.",
  },
  {
    id: "spa-advantage", label: "The Old Tension", component: <SpaAdvantageSlide />,
    steps: 5,
    render: (step: number) => <SpaAdvantageSlide step={step} />,
    notes: "Let's set the stage properly before diving into Next.js specifics, because this tension is real on both sides, and it's older than any of us arguing about it. This meme format is a decade old and the argument it's making hasn't changed. A SPA's navigation is genuinely instant (routing never leaves the browser), but you pay for that with a slower, heavier first load, because the browser needs the whole JS bundle before anything renders. A server-rendered app flips that trade: fast first paint, real SSR, great for SEO, but historically, every single navigation after that first load re-runs the whole route on the server again. Neither one was free. That's the tension Cache Components resolves. Let's get into exactly how, starting with what actually breaks on the server-rendered side.",
  },
  {
    id: "problem", label: "The Problem", component: <ProblemSlide />,
    notes: "So here's the actual problem on the server-rendered side, concretely. Before Next.js 16, a route is static or dynamic as a whole. There's no middle ground. One call to cookies(), one uncached fetch, anywhere in that route's component tree, and the entire route goes dynamic. Not just the part that needed fresh data: all of it. So a page that's 95% static content and 5% something that genuinely needs to be fresh per request pays the full dynamic-render cost on every single navigation, because the granularity Next.js worked at was the whole route, not the piece that actually needed to be dynamic. There's a client-side wrinkle to this too before we get to the actual fix. Let's cover that first.",
  },
  {
    id: "prefetch-trigger", label: "Viewport, Hover, Click", component: <PrefetchTriggerSlide />,
    steps: 3,
    render: (step: number) => <PrefetchTriggerSlide step={step} />,
    notes: "Before the fix, one layer on the client side: what actually triggers a prefetch, and why does it matter which one. Viewport is Next.js's default: an IntersectionObserver checks the instant a link is in the viewport, on load, not waiting for a scroll gesture. So on a page where every link already fits on screen, all of them fire at once, clicked or not, a real cost on a route this dynamic. Hover only fires on mouseenter or touchstart, even if you've turned the viewport trigger off. It costs far less because a hover correlates strongly with an actual click, you just trade away some head start. Click-only, meaning no prefetch at all, is what zoopla-web's own listing cards do today: a plain anchor tag, zero waste, but also zero speed win, a full cold navigation every time. Keep this in mind. It's exactly why the fix I'm about to show you matters at scale, not just for one click.",
  },
  {
    id: "prefetch-shift", label: "Prefetch, Before/After", component: <PrefetchShiftSlide />,
    steps: 2,
    render: (step: number) => <PrefetchShiftSlide step={step} />,
    notes: "Back to that client-side piece from a few slides ago, one more layer before we get to the actual code fix. Pre-16.3, prefetch fires per <Link> instance, not per route: a sidebar with twenty links to /listing/[id] used to send twenty separate prefetch requests, one per link, even though they're all the same route. Vercel themselves called that behavior ridiculous once they actually visualized it happening. Partial Prefetching flips the unit: Next.js now prefetches one reusable shell per route, cached client-side and shared across every link pointing at it. Twenty listing links, one shared shell. It's opt-in through a second flag in next.config.ts, and it actually requires Cache Components to already be enabled, more on that flag in a minute, which is what makes the mechanism cheap at scale.",
  },
  {
    id: "ways-to-fix", label: "Stream, Cache, Block", component: <WaysToFixSlide />,
    steps: 3,
    render: (step: number) => <WaysToFixSlide step={step} />,
    notes: "That was the client side: prefetch, before the click even happens. This is the server side: what happens once Next.js actually renders the route, and it's the generalized version of the exact fix you just saw. Every server await in a Next.js 16 route gets flagged, and the dev tools suggest exactly three treatments. Stream it: wrap it in Suspense, exactly what we just did with the personalization read. Cache it: mark the function 'use cache', exactly what we did with the listing fetch. Or block it, deliberately: export const instant = false on the page or layout, for the cases where you genuinely want that navigation to wait on the network, like a blog post that should never show stale cached content. This isn't a mockup. It's the real Next.js DevTools panel, flagging a real uncached await and suggesting real copy-pasteable prompts.",
  },
  {
    id: "before-after-diff", label: "The Fix", component: <BeforeAfterDiffSlide />,
    notes: "This is the same page as the two demo routes you are about to see, written both ways, with its two real API calls. The listing call does not depend on cookies. The account call sends the visitor's cookies, so it must never be cached. On the left, the old model. The page reads cookies, and that one call makes the whole route dynamic. There is no error and no warning: the listing, which could have been cached, is rebuilt on every request, because the route is all or nothing. On the right, Cache Components. Two choices replace that one silent decision. The account call is streamed behind Suspense, because it needs your cookies. The listing is cached with use cache and sits in the shell, which is built at build time and prefetched. I want to be fair about one thing: a Suspense with a skeleton, on its own, is the same as streaming with loading.js in the old model. The new part is use cache plus the shell. The real zoopla-web listing page change is the first step: the body moves into a Suspense, and the listing data would move into use cache next. Getting there also needed three small changes in shared code: the footer year, usePathname in the providers, and a Suspense around the header. And a warning for a real rollout: Cache Components is a global flag, and about a hundred other routes still use settings it rejects.",
  },
  {
    id: "three-navigations", label: "Three Ways to Navigate", component: <ThreeNavigationsSlide />,
    notes: "Three ways to navigate, side by side. Classic: no prefetch, the click waits for the server, and the cookies are read at the click, so the data is fresh. Classic with prefetch equals true: the browser asks for the whole page ahead of the click, one server render per visible card, so the click reads a copy it already holds and makes no request. That is why it is so fast. The price: the cookies were read at prefetch time, so the copy is stale, up to five minutes. Instant: this needs a config change, cacheComponents and partialPrefetching on in next config, not only a different link. With that, the default link, with no prefetch prop, prefetches one shell shared by every card. The shell and the listing are cached, the part that needs your cookies is read after the click, so it is always fresh. So it is not the whole page that is cached: it is the shell and the cacheable parts.",
  },
  {
    id: "live-demo", label: "Live Demo", component: <NavigationMechanicsSlide />,
    steps: 4,
    render: (step: number) => <NavigationMechanicsSlide step={step} />,
    notes: "Enough diagrams. These are three routes in the real zoopla-web repo: the same six real listings from the integration API, real API requests only, no artificial delays, production builds, inside the real Zoopla site layout. The listing page is simplified: photos, price, address, agent, plus one extra API call that is never cached. That call stands in for what the real page reads per visitor. Classic: no Cache Components, no loading boundary, the page reads cookies so the whole route is dynamic, and every click waits for the server. Classic plus Prefetch: same page, but the links use prefetch equals true, which prefetches the whole page ahead of the click, even a dynamic one. With the default prefetch, a dynamic page like this is skipped, and the response is only about 850 bytes of route structure. Instant: Cache Components and Partial Prefetching on, links use the default prefetch, so the browser downloads one shared App Shell for the whole route, and the cached listing fills in right after the click. Only the fresh API call waits for the server. The Classic routes run on their own server because the Cache Components flag is global to the app. Watch the Network tab with the filter set to underscore rsc, in a fresh window. Classic sends no listing prefetch at all. Classic plus Prefetch sends one full request per card, about four kilobytes each, each one a full server render. Instant sends one shell request shared by every card, plus small route tree lookups.",
  },
  {
    id: "zoopla-measurements", label: "Measured on zoopla-web", component: <ZooplaMeasurementsSlide />,
    notes: "Same three routes, inside the real Zoopla site layout, real API requests only, production builds. It is a fair setup: all three make the same two calls, the listing, cached for thirty minutes, and an account call that sends the visitor's cookies and is never cached. I click a card that is in view, after the prefetch has settled, and read the time from the badge. Classic: 159 to 188 milliseconds. The cookies make the whole route dynamic, so the whole page is rebuilt on the server at the click. Classic plus Prefetch, with prefetch equals true: 24 to 33 milliseconds. That is fast, and I want to be fair about the catch: the page was built before the click, with the cookies of that moment. The account data on screen was thirteen to fourteen seconds old, and a login in between would be missing, and the server built six full pages when the index loaded. Instant: the page frame shows after 27 to 45 milliseconds and the cached listing after 57 to 74. And the honest part: the account box, which needs your cookies, shows at 359 to 378 milliseconds, later than Classic's whole page. The data itself arrived at 185 to 250. React shows a box three hundred milliseconds after its skeleton appeared, and the badge in the demo says so. What Instant buys is not total time. It is that the page and the listing are there at once, and the part that needs fresh cookies streams in, never stale. One more detail: prefetch only starts for cards that are on screen, so I keep the cards in view.",
  },
  {
    id: "v0-case-study", label: "v0.app Case Study", component: <V0CaseStudySlide />,
    notes: "This isn't a toy app, either: this is Vercel's own v0.app in production, from their write-up on shipping this exact feature. Same mechanism, a much bigger codebase. Median navigation time drops from roughly 300ms to roughly 100ms the day the fixes shipped, and it's held there since.",
  },
  {
    id: "closing", label: "Questions", component: <ClosingSlide />,
    notes: "So, this isn't a SPA, and it was never trying to be one. The server still renders, Server Components still run, streaming still works exactly like it did before. It just learned which parts of the page never change, and stopped re-running them on every click. That one idea (component-level static-versus-dynamic instead of route-level) is the whole talk. Questions?",
  },
];

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
};

export default function Presentation() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showNotes, setShowNotes] = useState(false);
  const [subStep, setSubStep] = useState(0);

  const currentRef = useRef(current);
  useEffect(() => { currentRef.current = current; }, [current]);

  const go = useCallback((next: number) => {
    if (next < 0 || next >= slides.length) return;
    setDirection(next > currentRef.current ? 1 : -1);
    setCurrent(next);
    setSubStep(0);
  }, []);

  const goRef = useRef(go);
  useEffect(() => { goRef.current = go; }, [go]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        const totalSteps = slides[current].steps ?? 1;
        if (subStep < totalSteps - 1) setSubStep(s => s + 1);
        else go(current + 1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (subStep > 0) setSubStep(s => s - 1);
        else go(current - 1);
      }
      if (e.key === "Home") go(0);
      if (e.key === "End") go(slides.length - 1);
      if (e.key === "n" || e.key === "N") setShowNotes(v => !v);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [current, subStep, go]);

  // Auto-advance a slide's own reveal after a fixed delay (e.g. the hook slide's
  // punchline). Re-arms every time this slide is entered, cancels if you leave first.
  useEffect(() => {
    const ms = slides[current].autoAdvanceMs;
    if (!ms) return;
    const totalSteps = slides[current].steps ?? 1;
    const timer = setTimeout(() => {
      setSubStep(s => (s < totalSteps - 1 ? s + 1 : s));
    }, ms);
    return () => clearTimeout(timer);
  }, [current]);

  return (
    <div className="w-full h-full flex flex-col bg-[#f8fafc] overflow-hidden">
      {/* Top bar */}
      <div className="grid grid-cols-3 items-center px-6 py-2 border-b border-slate-200/80 bg-white/90 backdrop-blur-sm shrink-0 z-20">
        <div className="flex items-center gap-1.5">
          <span className="text-[14px] font-semibold text-slate-700">Instant Navigations</span>
          <span className="text-slate-300 text-sm">·</span>
          <span className="text-[14px] text-slate-400">JS Meetup 2026</span>
        </div>
        <div className="flex justify-center">
          <span className="text-[13px] font-medium text-slate-500 tracking-wide">{slides[current].label}</span>
        </div>
        <div className="flex justify-end items-center gap-2">
          <button
            onClick={() => setShowNotes(v => !v)}
            className={`text-[11px] font-bold px-2 py-0.5 rounded border transition-all ${showNotes ? "bg-orange-600 text-white border-orange-600" : "text-slate-400 border-slate-300 hover:border-slate-400"}`}
            title="Toggle speaker notes (N)"
          >
            NOTES
          </button>
          <span className="text-[13px] text-slate-400 tabular-nums font-medium">
            {current + 1} / {slides.length}
          </span>
        </div>
      </div>

      {/* Slide area */}
      <div className="flex-1 relative overflow-hidden min-h-0">
        <AnimatePresence custom={direction} mode="popLayout">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0"
          >
            {slides[current].render ? slides[current].render!(subStep) : slides[current].component}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Speaker notes panel */}
      <AnimatePresence>
        {showNotes && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 160, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="shrink-0 bg-slate-900 border-t border-slate-700 overflow-hidden z-20"
          >
            <div className="px-6 py-3 h-full flex flex-col overflow-y-auto">
              <div className="text-[10px] font-bold tracking-widest uppercase text-slate-500 mb-1 shrink-0">Speaker Notes - {slides[current].label}</div>
              <p className="text-[13px] text-slate-300 leading-relaxed">{slides[current].notes}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom nav */}
      <div className="flex items-center justify-between px-6 py-2.5 border-t border-slate-200/80 bg-white/90 backdrop-blur-sm shrink-0 z-20">
        <button
          onClick={() => go(current - 1)}
          disabled={current === 0}
          className="w-12 h-12 rounded-xl flex items-center justify-center border border-slate-200 bg-white text-slate-500 hover:text-slate-800 hover:bg-slate-50 disabled:opacity-20 disabled:cursor-not-allowed transition-all text-xl font-medium"
        >
          ←
        </button>

        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => go(i)}
              title={s.label}
              className="flex items-center justify-center"
            >
              <motion.div
                animate={{
                  width: i === current ? 24 : 7,
                  backgroundColor: i === current ? "#d97757" : "rgba(15,23,42,0.15)",
                }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="h-2 rounded-full"
              />
            </button>
          ))}
        </div>

        <button
          onClick={() => go(current + 1)}
          disabled={current === slides.length - 1}
          className="w-12 h-12 rounded-xl flex items-center justify-center border border-slate-200 bg-white text-slate-500 hover:text-slate-800 hover:bg-slate-50 disabled:opacity-20 disabled:cursor-not-allowed transition-all text-xl font-medium"
        >
          →
        </button>
      </div>
    </div>
  );
}
