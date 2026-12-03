// One-off measurement: what does each list page's viewport prefetch actually
// carry, classic vs instant - size and timing, not just count. Decides
// whether the DevTools Network-tab recording shows a real difference.
import { chromium } from "playwright";

const BASE = "http://localhost:3100";

async function measure(path) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const byUrl = new Map();
  page.on("request", (req) => {
    if (req.headers()["next-router-prefetch"]) {
      byUrl.set(req.url(), { start: Date.now(), url: req.url() });
    }
  });
  page.on("response", async (res) => {
    const entry = byUrl.get(res.url());
    if (!entry) return;
    entry.status = res.status();
    entry.durationMs = Date.now() - entry.start;
    try {
      const body = await res.body();
      entry.bytes = body.length;
    } catch {
      entry.bytes = -1;
    }
  });
  await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await browser.close();
  const entries = [...byUrl.values()];
  const totalBytes = entries.reduce((a, e) => a + (e.bytes ?? 0), 0);
  const avgMs = entries.reduce((a, e) => a + (e.durationMs ?? 0), 0) / (entries.length || 1);
  return { count: entries.length, totalBytes, avgMs, sample: entries[0] };
}

for (const path of ["/demo/classic/for-sale", "/demo/instant/for-sale"]) {
  const result = await measure(path);
  console.log(path, JSON.stringify(result, null, 2));
}
