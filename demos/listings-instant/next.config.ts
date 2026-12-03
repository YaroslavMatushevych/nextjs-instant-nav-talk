import type { NextConfig } from "next";

// New world: Cache Components + Partial Prefetching. "use cache" segments
// prerender into a static App Shell that ships instantly and is shared
// across every link to a route; per-URL and dynamic content stream in via
// Suspense instead of riding along on every prefetch.
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
