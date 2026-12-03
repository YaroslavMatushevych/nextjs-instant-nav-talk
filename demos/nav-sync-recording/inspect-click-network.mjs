// What does the Network tab show during the actual navigation CLICK
// (not the viewport prefetch)? Classic vs instant - timing and payload
// per request, to decide what the DevTools screen recording should show.
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
const ID = "10234871";

async function inspect(path, label) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });

  const events = [];
  const t0 = Date.now();
  page.on("request", (req) => events.push({ t: Date.now() - t0, type: "request", url: req.url() }));
  page.on("response", async (res) => {
    let bytes = -1;
    try {
      bytes = (await res.body()).length;
    } catch {}
    events.push({ t: Date.now() - t0, type: "response", url: res.url(), status: res.status(), bytes });
  });

  await page.locator(`a[href$="/${ID}"]`).first().click();
  await page.waitForTimeout(3000);
  await browser.close();

  console.log(`\n=== ${label} click navigation timeline ===`);
  for (const e of events) {
    if (e.type === "request") console.log(`${String(e.t).padStart(5)}ms  -> ${e.url}`);
    else console.log(`${String(e.t).padStart(5)}ms  <- ${e.status} ${e.bytes}b ${e.url}`);
  }
}

await inspect("/demo/classic/for-sale", "classic");
await inspect("/demo/instant/for-sale", "instant");
