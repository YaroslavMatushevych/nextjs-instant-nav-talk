import type { NextConfig } from "next";

// Genuinely old world: Next.js 15, before Cache Components existed at all —
// there's no flag to turn off because there's nothing to turn off. Every
// route is dynamic the moment it reads request-time data, so a click has
// to wait for the full server round trip before anything renders.
const nextConfig: NextConfig = {};

export default nextConfig;
