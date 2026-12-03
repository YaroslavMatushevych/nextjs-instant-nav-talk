import { chromium } from "playwright";

const BASE = "http://localhost:3100";
const TARGET_ID = "10234871";

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1600, height: 900 } });
const page = await context.newPage();

page.on("frameattached", (f) => console.log("attached", f.url()));
page.on("framenavigated", (f) => console.log(Date.now(), "navigated", f.url()));

await page.goto(`${BASE}/record`, { waitUntil: "load" });
const classicFrame = page.frameLocator('iframe[title="classic"]');
const instantFrame = page.frameLocator('iframe[title="instant"]');
await classicFrame.locator("a").first().waitFor({ state: "visible", timeout: 30000 });
await instantFrame.locator("a").first().waitFor({ state: "visible", timeout: 30000 });
console.log(Date.now(), "both lists visible, waiting 800ms then clicking");
await page.waitForTimeout(800);
console.log(Date.now(), "clicking now");
await classicFrame.locator(`a[href$="/${TARGET_ID}"]`).first().click();
await page.waitForTimeout(4000);
console.log(Date.now(), "done waiting");
await browser.close();
