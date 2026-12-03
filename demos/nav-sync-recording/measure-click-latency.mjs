// Ground-truth timing: fresh context each time, click the listing card the
// instant the list is visible (no lingering wait for background prefetch to
// finish), measure wall-clock ms until the real price text is visible.
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
const ID = "10234871";

async function measure(path, label) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded" });
  await page.locator(`a[href$="/${ID}"]`).first().waitFor({ state: "visible" });

  const t0 = Date.now();
  await page.locator(`a[href$="/${ID}"]`).first().click();
  await page.locator("text=Listed by").first().waitFor({ state: "visible", timeout: 10000 });
  const toShell = Date.now() - t0;

  let toBanner = null;
  try {
    await page.getByText(/Saved by you|Not saved yet/).first().waitFor({ state: "visible", timeout: 5000 });
    toBanner = Date.now() - t0;
  } catch {}

  await browser.close();
  console.log(`${label}: shell visible at +${toShell}ms, viewer banner at +${toBanner}ms`);
}

await measure("/demo/classic/for-sale", "classic (cold click)");
await measure("/demo/instant/for-sale", "instant (cold click)");
