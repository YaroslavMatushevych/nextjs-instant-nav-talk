// Real screen recording: one browser tab, two iframes (classic + instant
// for-sale demo), one real click on a listing card. NavSyncLink broadcasts
// the click to the sibling frame via postMessage, so both panes navigate in
// lockstep from a single, genuinely synchronized user action - not two
// separately-recorded clips stitched together.
//
// A CDP-level network throttle (Fast-3G-ish: 150ms latency, ~1.5Mbps down)
// is applied so the difference reads as a real pending network request in
// the injected live "Network" overlay, not just a silent client-side pause.
import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdtempSync, renameSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path, { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASE = "http://localhost:3100";
const OUT_DIR = "/Users/yaroslavmatushevych/Desktop/PERSONAL WORK/nextjs-instant-nav-talk/public/sources";
const TARGET_ID = "10234871";
const VIEWPORT = { width: 1600, height: 900 };
const overlayScript = readFileSync(path.join(__dirname, "overlay-init-script.js"), "utf8");

async function record() {
  const tmpVideoDir = mkdtempSync(path.join(tmpdir(), "nav-sync-"));
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: VIEWPORT,
    recordVideo: { dir: tmpVideoDir, size: VIEWPORT },
  });
  const page = await context.newPage();
  await page.addInitScript(overlayScript);

  const client = await context.newCDPSession(page);
  await client.send("Network.enable");
  await client.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: (1.5 * 1024 * 1024) / 8,
    uploadThroughput: (750 * 1024) / 8,
  });

  page.on("framenavigated", (f) => console.log(Date.now(), "navigated", f.url()));

  await page.goto(`${BASE}/record`, { waitUntil: "load", timeout: 60000 });

  const classicFrame = page.frameLocator('iframe[title="classic"]');
  const instantFrame = page.frameLocator('iframe[title="instant"]');
  await classicFrame.locator("a").first().waitFor({ state: "visible", timeout: 30000 });
  await instantFrame.locator("a").first().waitFor({ state: "visible", timeout: 30000 });
  await page.waitForTimeout(800);

  console.log(Date.now(), "CLICK");
  await classicFrame.locator(`a[href$="/${TARGET_ID}"]`).first().click();

  await page.waitForTimeout(4500);

  const videoPath = await page.video().path();
  await context.close();
  await browser.close();

  const webmDest = path.join(tmpVideoDir, "out.webm");
  renameSync(videoPath, webmDest);
  const mp4Dest = path.join(OUT_DIR, "nav-sync-comparison.mp4");
  execFileSync("ffmpeg", ["-y", "-i", webmDest, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4Dest]);
  rmSync(tmpVideoDir, { recursive: true, force: true });
  console.log(`[recorded] -> ${mp4Dest}`);
}

await record();
