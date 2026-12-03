"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

export const NAV_SYNC_MESSAGE = "zt-instant-nav-demo";

/**
 * A <Link> that, when embedded in an iframe, broadcasts its navigation
 * directly to every sibling frame in the tab (via window.top.frames) instead
 * of navigating itself. Each frame decides its own destination from its own
 * location, so a single real click drives classic and instant in lockstep —
 * a live A/B, not a screen recording. No parent-held state is involved.
 */
export default function NavSyncLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const router = useRouter();

  useEffect(() => {
    function handleMessage(e: MessageEvent) {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type !== NAV_SYNC_MESSAGE) return;
      const isClassic = window.location.pathname.startsWith("/demo/classic/");
      const target = isClassic ? e.data.classicHref : e.data.instantHref;
      if (target) router.push(target);
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [router]);

  return (
    <Link
      href={href}
      className={className}
      prefetch={true}
      onClick={(e) => {
        if (window.self === window.top) return;
        e.preventDefault();
        const classicHref = href.includes("/demo/instant/") ? href.replace("/demo/instant/", "/demo/classic/") : href;
        const instantHref = href.includes("/demo/classic/") ? href.replace("/demo/classic/", "/demo/instant/") : href;
        const isClassic = window.location.pathname.startsWith("/demo/classic/");
        router.push(isClassic ? classicHref : instantHref);
        const frames = window.top!.frames;
        for (let i = 0; i < frames.length; i++) {
          if (frames[i] === window) continue;
          frames[i].postMessage({ type: NAV_SYNC_MESSAGE, classicHref, instantHref }, window.location.origin);
        }
      }}
    >
      {children}
    </Link>
  );
}
