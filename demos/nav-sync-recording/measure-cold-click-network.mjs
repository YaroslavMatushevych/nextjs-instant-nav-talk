// Cold-click network timeline: click the instant the list is visible (no
// lingering wait), log every request/response with elapsed ms from click.
// This is what the DevTools Network-tab waterfall would actually show.
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
const ID = "10234871";

async function measure(path, label) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded" });
  await page.locator(`a[href$="/${ID}"]`).first().waitFor({ state: "visible" });

  const events = [];
  let t0 = null;
  page.on("request", (req) => {
    if (t0 !== null) events.push({ t: Date.now() - t0, type: "req", url: req.url() });
  });
  page.on("response", (res) => {
    if (t0 !== null) events.push({ t: Date.now() - t0, type: "res", status: res.status(), url: res.url() });
  });

  t0 = Date.now();
  await page.locator(`a[href$="/${ID}"]`).first().click();
  await page.locator("text=Listed by").first().waitFor({ state: "visible", timeout: 10000 });
  await page.waitForTimeout(300);

  await browser.close();
  console.log(`\n=== ${label} ===`);
  for (const e of events) {
    console.log(e.type === "req" ? `${String(e.t).padStart(5)}ms  -> ${e.url}` : `${String(e.t).padStart(5)}ms  <- ${e.status} ${e.url}`);
  }
}

await measure("/demo/classic/for-sale", "classic");
await measure("/demo/instant/for-sale", "instant");
