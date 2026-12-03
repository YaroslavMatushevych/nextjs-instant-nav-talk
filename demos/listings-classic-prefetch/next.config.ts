import type { NextConfig } from "next";

// Same genuinely old Next.js 15 world as listings-classic — no Cache
// Components API exists on this version — but links here use the default
// prefetch. Without a cached shell or a loading.js boundary, there's
// nothing static for the router to prefetch, so this proves prefetch
// alone doesn't fix a fully dynamic route.
const nextConfig: NextConfig = {};

export default nextConfig;
