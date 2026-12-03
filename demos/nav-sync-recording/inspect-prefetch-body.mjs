// Peek at what prefetch requests for one listing carry after a hover
// trigger, classic vs instant - real listing content or not? Logs every
// response after the hover instead of filtering by id/header, since the
// segment cache may use non-obvious URLs.
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
const ID = "10234871";

async function inspect(path, label) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const seen = [];
  page.on("response", async (res) => {
    const req = res.request();
    if (req.resourceType() === "document" && seen.length === 0) return; // skip initial nav doc
    seen.push({ url: res.url(), method: req.method(), status: res.status(), headers: req.headers() });
  });
  await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
  const before = seen.length;
  const link = page.locator(`a[href$="/${ID}"]`).first();
  await link.hover();
  await page.waitForTimeout(2000);
  const afterHover = seen.slice(before);
  await browser.close();
  console.log(`\n=== ${label} — requests fired by hover ===`);
  for (const r of afterHover) console.log(r.method, r.status, r.url, r.headers["next-router-prefetch"] ? "[prefetch]" : "");
}

await inspect("/demo/classic/for-sale", "classic");
await inspect("/demo/instant/for-sale", "instant");
