import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import path, { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const overlayScript = readFileSync(path.join(__dirname, "overlay-init-script.js"), "utf8");
const BASE = "http://localhost:3100";
const ID = "10234871";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 800, height: 900 } });
page.on("console", (msg) => console.log("PAGE:", msg.text()));
page.on("pageerror", (err) => console.log("PAGEERROR:", err.message));
await page.addInitScript(overlayScript);
await page.goto(`${BASE}/demo/classic/for-sale`, { waitUntil: "load" });
console.log("panel exists:", await page.locator("#__net_overlay__").count());
console.log("fetch is wrapped:", await page.evaluate(() => window.fetch.toString().slice(0, 60)));
await page.locator(`a[href$="/${ID}"]`).first().click();
await page.waitForTimeout(2500);
console.log("resource entries:", await page.evaluate(() =>
  performance.getEntriesByType("resource").filter(e => e.initiatorType === "fetch").map(e => [e.name, e.duration])
));
console.log("rows html:", await page.locator("#__net_rows__").innerHTML());
await browser.close();
