import { chromium } from "playwright";

const BASE = "http://localhost:3100";
const ID = "10234871";

async function inspect(path, label) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
  const link = page.locator(`a[href$="/${ID}"]`);
  console.log(label, "matches:", await link.count(), "href:", await link.first().getAttribute("href"));

  const events = [];
  const t0 = Date.now();
  page.on("request", (req) => events.push({ t: Date.now() - t0, type: "req", url: req.url() }));
  page.on("response", (res) => events.push({ t: Date.now() - t0, type: "res", url: res.url(), status: res.status() }));

  await link.first().click();
  console.log(label, "url right after click:", page.url());
  await page.waitForTimeout(500);
  console.log(label, "url +500ms:", page.url());
  await page.waitForTimeout(2500);
  console.log(label, "url +3000ms:", page.url());
  console.log(label, "body text snippet:", (await page.locator("body").innerText()).slice(0, 200));
  for (const e of events) console.log(" ", e.t, e.type, e.status ?? "", e.url);
  await browser.close();
}

await inspect("/demo/classic/for-sale", "classic");
await inspect("/demo/instant/for-sale", "instant");
