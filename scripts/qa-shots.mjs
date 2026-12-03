import { chromium } from "playwright";

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
await page.goto("http://localhost:8758/", { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
await page.waitForTimeout(2600);
await page.screenshot({ path: "/tmp/shot-hero.png" });
await page.evaluate(() => document.querySelector(".coverflow-stage")?.scrollIntoView({ block: "center" }));
await page.waitForTimeout(1800);
await page.screenshot({ path: "/tmp/shot-reels.png" });
await page.evaluate(() => document.querySelector("#plans")?.scrollIntoView({ block: "start" }));
await page.waitForTimeout(1200);
await page.screenshot({ path: "/tmp/shot-pricing.png" });
await browser.close();
console.log("shots ok");
