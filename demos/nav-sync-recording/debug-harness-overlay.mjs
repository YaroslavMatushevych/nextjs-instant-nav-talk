import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const script = readFileSync("demos/nav-sync-recording/overlay-init-script.js", "utf8");
const BASE = "http://localhost:3100";
const TARGET_ID = "10234871";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
page.on("console", (msg) => console.log("PAGE:", msg.text()));
await page.addInitScript(script);
await page.goto(`${BASE}/record`, { waitUntil: "load" });

const classicFrame = page.frameLocator('iframe[title="classic"]');
const instantFrame = page.frameLocator('iframe[title="instant"]');
await classicFrame.locator("a").first().waitFor({ state: "visible" });
await instantFrame.locator("a").first().waitFor({ state: "visible" });
console.log("overlay in classic:", await classicFrame.locator("#__net_overlay__").count());
console.log("overlay in instant:", await instantFrame.locator("#__net_overlay__").count());

await classicFrame.locator(`a[href$="/${TARGET_ID}"]`).first().click();
await page.waitForTimeout(3000);
console.log("classic status:", await classicFrame.locator("#__net_status__").innerText(), await classicFrame.locator("#__net_time__").innerText());
console.log("instant status:", await instantFrame.locator("#__net_status__").innerText(), await instantFrame.locator("#__net_time__").innerText());
await browser.close();
